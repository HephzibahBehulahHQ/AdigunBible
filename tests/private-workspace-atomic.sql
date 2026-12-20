-- Fresh database with deliberately over-broad provider default privileges.
create schema auth;create schema extensions;create extension pgcrypto with schema extensions;
create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz default now());
create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id),not_after timestamptz);
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb$$;
grant usage on schema auth to anon,authenticated;grant execute on function auth.uid(),auth.jwt() to anon,authenticated;
\i /work/supabase/migrations/20261122143812_adigunbible_accounts.sql
\i /work/supabase/migrations/20261122144610_adigunbible_otp_activation.sql
\i /work/supabase/migrations/20261122145211_adigunbible_password.sql
alter default privileges in schema public grant all on tables to public,anon,authenticated;
\i /work/supabase/deploy/adigunbible-private-workspace-atomic.sql
do $$declare t text;begin
 foreach t in array array['public.adigunbible_private_projects','public.adigunbible_private_profiles'] loop
  assert not has_table_privilege('authenticated',t,'TRUNCATE'),'TRUNCATE removed';
  assert not has_table_privilege('authenticated',t,'REFERENCES'),'REFERENCES removed';
  assert not has_table_privilege('authenticated',t,'TRIGGER'),'TRIGGER removed';
  assert not has_table_privilege('anon',t,'SELECT'),'anon/PUBLIC read removed';
  assert has_table_privilege('authenticated',t,'SELECT'),'intended SELECT retained under RLS';
 end loop;
 assert not has_table_privilege('authenticated','public.adigunbible_private_profiles','DELETE'),'profile delete not granted';
 assert not has_table_privilege('authenticated','adigunbible.workspace_sessions','SELECT'),'session records not readable';
end$$;
set role authenticated;
do $$begin begin truncate public.adigunbible_private_projects;raise exception 'TRUNCATE allowed';exception when insufficient_privilege then null;end;end$$;
reset role;
select 'PASS: fresh atomic migration bundle overrides unsafe provider defaults and denies TRUNCATE/session-table access' as result;
