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
