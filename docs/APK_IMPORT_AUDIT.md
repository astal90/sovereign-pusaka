# Import plan — CronusUjian APK snapshot (2026-12-23)

## Verified locally
- Uploaded `CronusUjian.apk` contains **1,096** files under `assets/www/`, ~160.34 MB uncompressed.
- Its existing web code loads `online-config.js`, `supabase.js`, and `online.js`.
- The bundled `online-config.js` contains a Supabase **publishable client key** and project URL; never commit secret service-role keys.
- `antaramuka.js` still checks the old `semangat-rimba/version.json` updater.
- `online.js` still uses old site URL for auth redirects.
- `anim-eo.js` and possibly other EO-sourced files require provenance/license review before public redistribution.
- Multiplayer runtime, Supabase database setup, and Pages deployment have **not** been verified live.
- The UI contains Malay-language strings, so English-only localization is pending.

## Safe import workflow
A ZIP of the APK's web assets and a Windows Git uploader script has been prepared in the chat as a downloadable artifact. The upload script **creates an import branch** rather than overwriting `main`. Before using the package on this **public** GitHub repository, review rights to publish all included assets and code. Prefer a private staging repository if any rights are unclear.

## Next verification
1. Review the imported branch and inspect added files, with appropriate source distribution rights.
2. Make a complete English-only UI migration on a separate branch.
3. Move player economy, progression and PvP from client-trusted messages into a trusted backend.
4. Configure GitHub Pages and update the website version URL/manifest only after the new host works.
5. Configure Supabase allowed redirect URLs and RLS; two-account PC/Android/browser tests.
6. Rebuild PC and Android wrappers to use the validated new update URL.

**Do not merge to main or declare the MMO online until these checks pass.**
