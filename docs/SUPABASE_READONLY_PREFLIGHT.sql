-- Sovereign: Pusaka — READ-ONLY Supabase backend preflight
-- Run in the target Supabase project's SQL Editor with an authorized administrator.
-- Do NOT post screenshots with private player rows or database credentials.
-- This script makes no changes to database data or policies.
--
-- 1) Confirm current project / database (project identity should be checked in dashboard):
select current_database() as db, current_user as running_as, now() as checked_at;

-- 2) Confirm character storage and RLS:
select c.table_schema, c.table_name, c.row_security, c.row_security_forced
from information_schema.tables t
join pg_catalog.pg_class c on c.relname=t.table_name
join pg_catalog.pg_namespace n on n.oid=c.relnamespace and n.nspname=t.table_schema
where t.table_schema='public' and t.table_name='watak' and t.table_type='BASE TABLE';

-- 3) List table columns:
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema='public' and table_name='watak'
order by ordinal_position;

-- 4) Review active policies:
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_catalog.pg_policies
where schemaname='public' and tablename='watak'
order by policyname;

-- 5) Confirm grants to authenticated clients:
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='watak'
  and grantee in ('anon','authenticated')
order by grantee, privilege_type;

-- 6) Confirm uniqueness of character names:
select i.indexname, i.indexdef
from pg_indexes i
where i.schemaname='public' and i.tablename='watak';

-- 7) Confirm Realtime extension / publications (presence and broadcast do not
-- require adding watak to supabase_realtime publication).
select extname from pg_extension where extname in ('pgcrypto','pgjwt');
select pubname from pg_publication where pubname='supabase_realtime';

-- Important: SQL alone does not prove Realtime presence/broadcast authorization,
-- email redirects, safe ownership, gameplay correctness, or two-player readiness.
