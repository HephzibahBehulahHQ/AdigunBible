-- PROPOSED separate recovery migration. Workspace schema is already installed;
-- do NOT replay its atomic bundle. Root reviews/applies this function separately.
begin;
create function public.adigunbible_reset_password_account(activation_proof text,email_address text,password_proof text) returns boolean language plpgsql volatile security definer set search_path='' as $$
declare subject uuid:=auth.uid();claims jsonb:=auth.jwt();sid uuid;
begin
 if subject is null or claims->>'is_anonymous'='true' or email_address is distinct from lower(claims->>'email') or password_proof is null or password_proof !~ '^[0-9a-f]{64}$' or jsonb_typeof(claims->'exp') is distinct from 'number' or (claims->>'exp')::numeric<=extract(epoch from now()) then return false;end if;
 sid:=(claims->>'session_id')::uuid;
 if not exists(select 1 from auth.sessions s join auth.users u on u.id=s.user_id where s.id=sid and s.user_id=subject and (s.not_after is null or s.not_after>now()) and u.email_confirmed_at is not null)
   or not exists(select 1 from adigunbible.accounts where user_id=subject and login_email=email_address and email_otp_verified_at is not null) then return false;end if;
 -- Existing helper verifies the trusted activation proof and fresh OTP AMR.
 if adigunbible.activate_account(activation_proof) is not true then return false;end if;
 update adigunbible.accounts set password_hash=extensions.crypt(password_proof,extensions.gen_salt('bf',12)) where user_id=subject and login_email=email_address;
 if not found then return false;end if;
 update adigunbible.workspace_sessions set revoked_at=now() where owner_id=subject and revoked_at is null;
 return true;
exception when invalid_text_representation or numeric_value_out_of_range then return false;
end$$;
revoke execute on function public.adigunbible_reset_password_account(text,text,text) from public,anon,authenticated;
grant execute on function public.adigunbible_reset_password_account(text,text,text) to authenticated;
commit;
