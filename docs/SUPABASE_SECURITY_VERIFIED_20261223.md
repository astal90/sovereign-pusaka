# Supabase backend security check — 2026-12-23

Project: `irvlnounwfkutfitbvzt` (Semangat Rimba), ACTIVE_HEALTHY.

## Applied
Revoked `TRUNCATE`, `REFERENCES` and `TRIGGER` privileges from `anon` and `authenticated` on `public.watak`.

## Verified after change
- 2 auth accounts and 2 character records still exist (counts only; no personal data copied).
- `public.watak` RLS remains enabled.
- `authenticated` retains only SELECT, INSERT, UPDATE, DELETE for ordinary character operations; `anon` has no direct privileges on this table.
- Existing owner-scoped RLS policies remain in place.

## Still unresolved
- No live two-device Realtime/Presence/Chat verification yet.
- The current client trusts character JSON, gold, progression, and PvP damage; not ready for public economy/PvP.
- Supabase password leak protection warning and four RLS performance advisory warnings remain.
- Supabase Realtime authorization and public-channel setting require validation before any production configuration change.
- GitHub Pages is not yet enabled on the new repository; imported game is not merged into `main`.

Do not claim full multiplayer launch based on these database-only checks.
