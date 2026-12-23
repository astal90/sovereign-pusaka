# Sovereign: Pusaka — APK Web Source Snapshot

This directory was extracted from the user-provided `CronusUjian.apk` on 2026-12-23.
It is a **source snapshot for review**, not a verified production multiplayer release.

## Key notes
- Existing code uses Supabase Auth and Realtime, but no working online session has been confirmed.
- The original Windows/Android clients may still update from the previous `semangat-rimba` URL.
- The player-facing game contains Malay strings; the target is English-only.
- The animation file `anim-eo.js` and other assets need a rights/provenance review before public redistribution.
- Do not enable public multiplayer without backend-side protection for player stats, items and combat.
- Never add Supabase service-role secrets or signing credentials to this repository.

## Publish after validation
Update URLs, re-generate version.json, configure new GitHub Pages and Supabase redirects,
verify a real two-player test, and rebuild Windows/Android launchers.
