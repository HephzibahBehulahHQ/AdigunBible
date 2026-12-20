-- Synthetic users in disposable PostgreSQL; no provider credentials or real mail.
create role anon;
create role authenticated;
create schema auth;
create table auth.users(id uuid primary key,email text);
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb$$;
grant usage on schema auth to anon,authenticated;
grant execute on function auth.uid(),auth.jwt() to anon,authenticated;
\i /work/supabase/migrations/20261122143812_adigunbible_accounts.sql
\i /work/supabase/migrations/20261220093000_adigunbible_private_workspace.sql
insert into auth.users values('11111111-1111-4111-8111-111111111111','a@example.test'),('22222222-2222-4222-8222-222222222222','b@example.test');
insert into adigunbible.accounts(user_id) select id from auth.users;
set role authenticated;
set request.jwt.claim.sub='11111111-1111-4111-8111-111111111111';
set request.jwt.claims='{"is_anonymous":false}';
insert into public.adigunbible_private_projects(id,owner_id,title,document) values('33333333-3333-4333-8333-333333333333',auth.uid(),'A study','{"format":"adigunbible-study-v1","references":["GEN.1.1"]}');
insert into public.adigunbible_private_profiles(owner_id,display_name) values(auth.uid(),'A profile');
do $$begin assert (select count(*)=1 from public.adigunbible_private_projects),'A own list';assert (select display_name='A profile' from public.adigunbible_private_profiles),'A profile';end$$;
set request.jwt.claim.sub='22222222-2222-4222-8222-222222222222';
do $$declare changed integer;begin
 assert (select count(*)=0 from public.adigunbible_private_projects),'B cannot list A';
 assert (select count(*)=0 from public.adigunbible_private_projects where id='33333333-3333-4333-8333-333333333333'),'B direct ID hidden';
 assert (select count(*)=0 from public.adigunbible_private_profiles),'B profile isolated';
 update public.adigunbible_private_projects set title='stolen',revision=2 where id='33333333-3333-4333-8333-333333333333';get diagnostics changed=row_count;assert changed=0,'B overwrite denied';
 delete from public.adigunbible_private_projects where id='33333333-3333-4333-8333-333333333333';get diagnostics changed=row_count;assert changed=0,'B delete denied';
 begin insert into public.adigunbible_private_projects(owner_id,title,document) values('11111111-1111-4111-8111-111111111111','spoof','{"format":"adigunbible-study-v1","references":[]}');raise exception 'owner spoof allowed';exception when insufficient_privilege then null;end;
 begin insert into public.adigunbible_private_projects(owner_id,title,document) values(auth.uid(),'generic','{"a":1}');raise exception 'generic document accepted';exception when check_violation then null;end;
end$$;
set request.jwt.claim.sub='11111111-1111-4111-8111-111111111111';
do $$declare changed integer;begin
 update public.adigunbible_private_projects set title='revision 2',revision=2 where id='33333333-3333-4333-8333-333333333333' and revision=1;get diagnostics changed=row_count;assert changed=1,'A update';
 update public.adigunbible_private_projects set title='stale',revision=2 where id='33333333-3333-4333-8333-333333333333' and revision=1;get diagnostics changed=row_count;assert changed=0,'stale update refused';
 assert(select document->'references'='["GEN.1.1"]'::jsonb from public.adigunbible_private_projects),'native data retained';
end$$;
set request.jwt.claims='{"is_anonymous":true}';
do $$begin assert (select count(*)=0 from public.adigunbible_private_projects),'anonymous JWT cannot read';end$$;
reset role;
set role anon;
do $$begin begin perform 1 from public.adigunbible_private_projects;raise exception 'anon access allowed';exception when insufficient_privilege then null;end;end$$;
reset role;
select 'PASS: actual PostgreSQL owner/product RLS, A/B direct IDs/CRUD/profile, native schema, revision predicates and anonymous denial' as result;

-- Preserve the original migration/tests above; apply the additive fresh-session
-- proposal against the actual existing password/activation helpers below.
create schema extensions;
create extension pgcrypto with schema extensions;
alter table auth.users add column email_confirmed_at timestamptz default now();
create table auth.sessions(id uuid primary key,user_id uuid not null references auth.users(id),not_after timestamptz);
\i /work/supabase/migrations/20261122144610_adigunbible_otp_activation.sql
\i /work/supabase/migrations/20261122145211_adigunbible_password.sql
insert into adigunbible.activation_key(proof_hash) values(sha256(convert_to(repeat('x',72),'UTF8')));
update adigunbible.accounts a set login_email=u.email,email_otp_verified_at=now(),password_hash=extensions.crypt(repeat('a',64),extensions.gen_salt('bf',4)) from auth.users u where u.id=a.user_id;
insert into auth.sessions values('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','11111111-1111-4111-8111-111111111111',now()+interval '1 hour'),('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','22222222-2222-4222-8222-222222222222',now()+interval '1 hour');
\i /work/supabase/migrations/20261220103000_adigunbible_verified_workspace_sessions.sql
set role authenticated;
set request.jwt.claim.sub='11111111-1111-4111-8111-111111111111';
select set_config('request.jwt.claims',jsonb_build_object('email','a@example.test','is_anonymous',false,'session_id','aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','exp',extract(epoch from now())+3600,'amr',jsonb_build_array(jsonb_build_object('method','otp','timestamp',extract(epoch from now()))))::text,false);
do $$begin
 assert not public.adigunbible_has_workspace_session(),'provider JWT alone is not a product session';
 assert (select count(*)=0 from public.adigunbible_private_projects),'membership alone cannot read';
 assert not public.adigunbible_create_workspace_session('bad','a@example.test',repeat('a',64)),'wrong existing proof denied';
 assert not public.adigunbible_create_workspace_session(repeat('x',72),'a@example.test',repeat('b',64)),'wrong product password denied';
 assert not public.adigunbible_create_workspace_session(repeat('x',72),'b@example.test',repeat('a',64)),'mismatched email denied';
 begin perform 1 from adigunbible.workspace_sessions;raise exception 'session table leaked';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{amr}',jsonb_build_array(jsonb_build_object('method','otp','timestamp',extract(epoch from now())-601)))::text,false);
do $$begin assert not public.adigunbible_create_workspace_session(repeat('x',72),'a@example.test',repeat('a',64)),'stale OTP denied';end$$;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{amr}',jsonb_build_array(jsonb_build_object('method','otp','timestamp',extract(epoch from now()))))::text,false);
do $$begin
 assert public.adigunbible_create_workspace_session(repeat('x',72),'a@example.test',repeat('a',64)),'fresh password+OTP bound';
 assert public.adigunbible_has_workspace_session(),'valid binding';
 assert (select count(*)=1 from public.adigunbible_private_projects),'A own data restored';
 assert public.adigunbible_revoke_workspace_session(),'product signout recorded';
 assert not public.adigunbible_has_workspace_session(),'revoked product binding denied';
 assert (select count(*)=0 from public.adigunbible_private_projects),'revocation enforced by RLS';
 assert not public.adigunbible_create_workspace_session(repeat('x',72),'a@example.test',repeat('a',64)),'revoked binding cannot reactivate';
end$$;
reset role;
insert into auth.sessions values('cccccccc-cccc-4ccc-8ccc-cccccccccccc','11111111-1111-4111-8111-111111111111',now()+interval '1 hour');
set role authenticated;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{session_id}',to_jsonb('cccccccc-cccc-4ccc-8ccc-cccccccccccc'::text))::text,false);
do $$begin assert public.adigunbible_create_workspace_session(repeat('x',72),'a@example.test',repeat('a',64)),'new provider session can bind';end$$;
reset role;
delete from auth.sessions where id='cccccccc-cccc-4ccc-8ccc-cccccccccccc';
set role authenticated;
do $$begin assert not public.adigunbible_has_workspace_session(),'revoked provider session denied';assert (select count(*)=0 from public.adigunbible_private_projects),'provider revocation in RLS';end$$;
set request.jwt.claim.sub='22222222-2222-4222-8222-222222222222';
select set_config('request.jwt.claims',jsonb_build_object('email','b@example.test','is_anonymous',false,'session_id','bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','exp',extract(epoch from now())+3600,'amr',jsonb_build_array(jsonb_build_object('method','otp','timestamp',extract(epoch from now()))))::text,false);
do $$begin
 assert public.adigunbible_create_workspace_session(repeat('x',72),'b@example.test',repeat('a',64)),'B own fresh session';
 assert (select count(*)=0 from public.adigunbible_private_projects),'B cannot list A with valid product session';
 insert into public.adigunbible_private_projects(owner_id,title,document) values(auth.uid(),'B verified study','{"format":"adigunbible-study-v1","references":["GEN.1.2"]}');
 assert (select count(*)=1 from public.adigunbible_private_projects),'B own save';
 assert (select count(*)=0 from public.adigunbible_private_projects where id='33333333-3333-4333-8333-333333333333'),'B direct A ID denied';
end$$;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{exp}',to_jsonb(extract(epoch from now())-1))::text,false);
do $$begin assert not public.adigunbible_has_workspace_session(),'expired JWT denied';assert (select count(*)=0 from public.adigunbible_private_projects),'expired JWT RLS';end$$;
reset role;
select 'PASS: existing proof/password + fresh OTP + live auth.sessions + owner binding + expiry/revocation + real A/B RLS' as result;

\i /work/supabase/migrations/20261220104000_adigunbible_password_recovery.sql
set role authenticated;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{exp}',to_jsonb(extract(epoch from now())+3600))::text,false);
do $$begin
 assert not public.adigunbible_reset_password_account('bad','b@example.test',repeat('b',64)),'recovery wrong proof denied';
 assert not public.adigunbible_reset_password_account(repeat('x',72),'a@example.test',repeat('b',64)),'recovery foreign email denied';
 assert public.adigunbible_reset_password_account(repeat('x',72),'b@example.test',repeat('b',64)),'fresh verified recovery';
 assert not public.adigunbible_has_workspace_session(),'reset revokes product sessions';
end$$;
reset role;
do $$begin
 assert not adigunbible.password_sign_in(repeat('x',72),'b@example.test',repeat('a',64)),'old product password rejected';
 assert adigunbible.password_sign_in(repeat('x',72),'b@example.test',repeat('b',64)),'new product password accepted';
 assert adigunbible.password_sign_in(repeat('x',72),'a@example.test',repeat('a',64)),'other account password unchanged';
end$$;
set role authenticated;
select set_config('request.jwt.claims',jsonb_set(auth.jwt(),'{amr}','[]'::jsonb)::text,false);
do $$begin assert not public.adigunbible_reset_password_account(repeat('x',72),'b@example.test',repeat('a',64)),'recovery missing fresh OTP denied';end$$;
reset role;
-- Fault-inject NULL helpers only in this disposable database; restore exact defs.
insert into auth.sessions values('dddddddd-dddd-4ddd-8ddd-dddddddddddd','22222222-2222-4222-8222-222222222222',now()+interval '1 hour');
select set_config('request.jwt.claims',jsonb_set(jsonb_set(auth.jwt(),'{session_id}',to_jsonb('dddddddd-dddd-4ddd-8ddd-dddddddddddd'::text)),'{amr}',jsonb_build_array(jsonb_build_object('method','otp','timestamp',extract(epoch from now()))))::text,false);
do $$declare original text:=pg_get_functiondef('adigunbible.password_sign_in(text,text,text)'::regprocedure);begin
 execute 'create or replace function adigunbible.password_sign_in(activation_proof text,email_address text,password_proof text) returns boolean language sql stable security definer set search_path='''' as $f$select null::boolean$f$';
 assert not public.adigunbible_create_workspace_session(repeat('x',72),'b@example.test',repeat('b',64)),'NULL password helper fails closed';execute original;
end$$;
do $$declare original text:=pg_get_functiondef('adigunbible.activate_account(text)'::regprocedure);begin
 execute 'create or replace function adigunbible.activate_account(activation_proof text) returns boolean language sql volatile security definer set search_path='''' as $f$select null::boolean$f$';
 assert not public.adigunbible_reset_password_account(repeat('x',72),'b@example.test',repeat('a',64)),'NULL activation helper fails closed';execute original;
end$$;
select 'PASS: fresh OTP recovery changes only own password, rejects old password, revokes sessions and fails closed on NULL helpers' as result;
