-- PROPOSED additive hardening. Root must review/apply centrally after the earlier
-- private-workspace migration. Reuses the existing activation proof; no new key.
begin;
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
commit;
