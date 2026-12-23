# Sovereign: Pusaka

Official repository for **Sovereign: Pusaka**, a multiplayer RPG project targeting Windows, Android and web.

## Status (2026-12-23)
- Repository is connected and initialized; the playable game has not been imported here yet.
- Uploaded `CronusUjian.apk` bundles web game files in `assets/www/`, including `online.js`, `online-config.js`, maps, 3D assets and `version.json`.
- Its bundled README and update manifest still point to the previous `astal90/semangat-rimba` project. Leave existing EXE/APK update endpoints unchanged until a new site and manifest have been validated.
- Multiplayer logic for Supabase Auth, character records and Realtime events exists in the uploaded build, but a live two-player test has not been performed.

## Next steps
1. Extract/review complete game sources and asset redistribution rights; import original sources instead of copying only compiled EXE/APK.
2. Rebuild the update manifest from files actually deployed here.
3. Configure and test GitHub Pages; it hosts static game files, **not** a dedicated multiplayer game server.
4. Validate staging Supabase schema, RLS, Realtime policies, login and character saving.
5. Test two different accounts and clients in the same zone, including chat, movement and reconnection.
6. Secure item/gold/level updates and PvP with trusted server-side validation before opening public multiplayer.
7. Build and test Windows/Android packages with the new approved update URL.

## Product policy
- Player-facing UI: **English only**.
- Do not commit service-role secrets, private player data or application signing keys.
- Preserve the older `semangat-rimba` repository independently until migration is verified.
