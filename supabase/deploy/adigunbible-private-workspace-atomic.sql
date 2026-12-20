-- REVIEW REQUIRED: apply this pair as ONE transaction; cloud remains OFF.
BEGIN;
-- Source supabase/migrations/20261220093000_adigunbible_private_workspace.sql SHA256 484f00f0b18af472a21c475d4f356265bf253bb92bf90605f187ba55425f2fe2
-- PROPOSED migration. Do not apply without reviewing the owning Supabase project.
-- Public schema is used because the existing API exposes it. Every table is
-- product-specific; existing password/activation functions are unchanged.

create or replace function public.adigunbible_valid_study_document(doc jsonb) returns boolean language plpgsql immutable set search_path=public as $$
begin
 if jsonb_typeof(doc) is distinct from 'object' or doc->>'format' is distinct from 'adigunbible-study-v1' or jsonb_typeof(doc->'references') is distinct from 'array' then return false;end if;
 if (select count(*) from jsonb_object_keys(doc))<>2 or jsonb_array_length(doc->'references')>10000 then return false;end if;
 return not exists(select 1 from jsonb_array_elements(doc->'references') entry where jsonb_typeof(entry)<>'string' or not ((entry#>>'{}') ~ '^[^.]{1,60}\.[0-9]{1,3}\.[0-9]{1,3}$'));
end$$;
create table if not exists public.adigunbible_private_projects (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 product_id text not null default 'adigunbible' check(product_id='adigunbible'),
 revision integer not null default 1 check(revision>=1),
 title text not null check(length(title) between 1 and 160),
 document jsonb not null check(public.adigunbible_valid_study_document(document) and octet_length(document::text)<=1100000),
 updated_at timestamptz not null default now()
);
create table if not exists public.adigunbible_private_profiles (
 owner_id uuid not null references auth.users(id) on delete cascade,
 product_id text not null default 'adigunbible' check(product_id='adigunbible'),
 display_name text not null default '' check(length(display_name)<=80),
 avatar_data_url text check(avatar_data_url is null or (length(avatar_data_url)<=180000 and avatar_data_url ~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$')),
 updated_at timestamptz not null default now(),
 primary key(owner_id,product_id)
);
alter table public.adigunbible_private_projects enable row level security;
alter table public.adigunbible_private_projects force row level security;
alter table public.adigunbible_private_profiles enable row level security;
alter table public.adigunbible_private_profiles force row level security;
revoke all on public.adigunbible_private_projects,public.adigunbible_private_profiles from anon;
grant select,insert,update,delete on public.adigunbible_private_projects to authenticated;
grant select,insert,update on public.adigunbible_private_profiles to authenticated;
create policy adigunbible_project_owner on public.adigunbible_private_projects for all to authenticated using(auth.uid()=owner_id and product_id='adigunbible' and public.adigunbible_has_account() and (auth.jwt()->>'is_anonymous') is distinct from 'true') with check(auth.uid()=owner_id and product_id='adigunbible' and public.adigunbible_has_account() and (auth.jwt()->>'is_anonymous') is distinct from 'true');
create policy adigunbible_profile_owner on public.adigunbible_private_profiles for all to authenticated using(auth.uid()=owner_id and product_id='adigunbible' and public.adigunbible_has_account() and (auth.jwt()->>'is_anonymous') is distinct from 'true') with check(auth.uid()=owner_id and product_id='adigunbible' and public.adigunbible_has_account() and (auth.jwt()->>'is_anonymous') is distinct from 'true');
create or replace function public.adigunbible_workspace_updated_at() returns trigger language plpgsql set search_path=public as $$begin new.updated_at=now();return new;end$$;
create trigger adigunbible_projects_updated before update on public.adigunbible_private_projects for each row execute function public.adigunbible_workspace_updated_at();
create trigger adigunbible_profiles_updated before update on public.adigunbible_private_profiles for each row execute function public.adigunbible_workspace_updated_at();

-- Source supabase/migrations/20261220103000_adigunbible_verified_workspace_sessions.sql SHA256 b7325a218cf61c53836b3ddf66c366c988cc9b49fdc366fa035ad356b9132bd0
-- PROPOSED additive hardening. Root must review/apply centrally after the earlier
-- private-workspace migration. Reuses the existing activation proof; no new key.

create table adigunbible.workspace_sessions (
 session_id uuid primary key references auth.sessions(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,
 expires_at timestamptz not null,
 revoked_at timestamptz,
 verified_at timestamptz not null default now()
);
alter table adigunbible.workspace_sessions enable row level security;
revoke all on adigunbible.workspace_sessions from public,anon,authenticated;

create function adigunbible.has_workspace_session() returns boolean language plpgsql stable security definer set search_path='' as $$
declare claims jsonb:=auth.jwt(); sid uuid; subject uuid:=auth.uid();
begin
 if subject is null or claims->>'is_anonymous'='true' or jsonb_typeof(claims->'exp') is distinct from 'number' or (claims->>'exp')::numeric<=extract(epoch from now()) then return false;end if;
 sid:=(claims->>'session_id')::uuid;
 return exists(select 1 from adigunbible.workspace_sessions p join auth.sessions s on s.id=p.session_id and s.user_id=p.owner_id join auth.users u on u.id=p.owner_id where p.session_id=sid and p.owner_id=subject and p.revoked_at is null and p.expires_at>now() and (s.not_after is null or s.not_after>now()) and u.email_confirmed_at is not null)
   and (public.adigunbible_has_account() is true);
exception when invalid_text_representation or numeric_value_out_of_range then return false;
end$$;

create function public.adigunbible_create_workspace_session(activation_proof text,email_address text,password_proof text) returns boolean language plpgsql volatile security definer set search_path='' as $$
declare claims jsonb:=auth.jwt(); subject uuid:=auth.uid(); sid uuid; deadline timestamptz;
begin
 if subject is null or claims->>'is_anonymous'='true' or jsonb_typeof(claims->'exp') is distinct from 'number' or (claims->>'exp')::numeric<=extract(epoch from now()) or email_address is distinct from lower(claims->>'email') then return false;end if;
 sid:=(claims->>'session_id')::uuid;deadline:=to_timestamp((claims->>'exp')::double precision);
 if not exists(select 1 from auth.sessions s join auth.users u on u.id=s.user_id where s.id=sid and s.user_id=subject and (s.not_after is null or s.not_after>now()) and u.email_confirmed_at is not null)
   or not exists(select 1 from adigunbible.accounts where user_id=subject and login_email=email_address and email_otp_verified_at is not null)
   or adigunbible.password_sign_in(activation_proof,email_address,password_proof) is not true then return false;end if;
 -- Existing helper verifies the trusted proof and a fresh OTP AMR timestamp.
 if adigunbible.activate_account(activation_proof) is not true then return false;end if;
 insert into adigunbible.workspace_sessions(session_id,owner_id,expires_at) values(sid,subject,deadline)
 on conflict(session_id) do update set expires_at=excluded.expires_at,revoked_at=null,verified_at=now() where adigunbible.workspace_sessions.owner_id=subject and adigunbible.workspace_sessions.revoked_at is null;
 return found;
exception when invalid_text_representation or numeric_value_out_of_range then return false;
end$$;

create function public.adigunbible_revoke_workspace_session() returns boolean language plpgsql volatile security definer set search_path='' as $$
begin
 update adigunbible.workspace_sessions set revoked_at=now() where owner_id=auth.uid() and session_id=(auth.jwt()->>'session_id')::uuid;
 return found;
exception when invalid_text_representation then return false;
end$$;
create function public.adigunbible_has_workspace_session() returns boolean language sql stable security definer set search_path='' as $$select adigunbible.has_workspace_session()$$;
revoke execute on function adigunbible.has_workspace_session(),public.adigunbible_create_workspace_session(text,text,text),public.adigunbible_revoke_workspace_session(),public.adigunbible_has_workspace_session() from public,anon,authenticated;
grant execute on function adigunbible.has_workspace_session(),public.adigunbible_create_workspace_session(text,text,text),public.adigunbible_revoke_workspace_session(),public.adigunbible_has_workspace_session() to authenticated;
revoke all on public.adigunbible_private_projects,public.adigunbible_private_profiles from public,anon,authenticated;
grant select,insert,update,delete on public.adigunbible_private_projects to authenticated;
grant select,insert,update on public.adigunbible_private_profiles to authenticated;
alter policy adigunbible_project_owner on public.adigunbible_private_projects using(auth.uid()=owner_id and product_id='adigunbible' and adigunbible.has_workspace_session()) with check(auth.uid()=owner_id and product_id='adigunbible' and adigunbible.has_workspace_session());
alter policy adigunbible_profile_owner on public.adigunbible_private_profiles using(auth.uid()=owner_id and product_id='adigunbible' and adigunbible.has_workspace_session()) with check(auth.uid()=owner_id and product_id='adigunbible' and adigunbible.has_workspace_session());
COMMIT;
