-- PROPOSED migration. Do not apply without reviewing the owning Supabase project.
-- Public schema is used because the existing API exposes it. Every table is
-- product-specific; existing password/activation functions are unchanged.
begin;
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
commit;
