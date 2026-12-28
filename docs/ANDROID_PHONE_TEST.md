# Sovereign: Pusaka — Android phone test

This is a **side-by-side test build**, not a finished production multiplayer release.

## Getting the APK
1. Open **GitHub Actions → Build Android test APK** in this repository.
2. Open the latest **successful** run on branch `test/multiplayer-preflight-20261223`.
3. Download the `Sovereign-Pusaka-Android-TEST` artifact from the run's **Artifacts** section.
4. Extract the ZIP; install `android-app-debug.apk` on Android.
5. Android may request permission to install an app from your file manager/browser. Only use this APK from your own repository; disable that permission again afterwards.

## First phone test
- Open **Sovereign Pusaka TEST**. It contains the web assets from the imported APK and should open without needing GitHub Pages.
- Connect to the internet for Supabase login; without internet, multiplayer is not available.
- Try login using an existing test account. **Do not enter privileged Supabase keys** into the app.
- Test creation/loading of a character, map navigation, menus and touch controls.
- On a **second device**, use a different test account, join the same area, and verify movement, chat, Presence, disconnect/reconnect, and persistence.
- Record screenshots and steps when something fails. Avoid exposing real emails/passwords in logs/screenshots.

## Known limitations
- The standalone debug wrapper is separately identified as `com.astal90.sovereignpusaka.test`, so it does not overwrite the existing installed game.
- Its signature is Android's temporary debug key; it is not an upgradeable signed production app.
- The bundled account recovery / verification flows reference the old website by default. Those links are **not yet migrated**.
- The game currently uses Malay UI text; English-only localization is not complete.
- Realtime logs show activity, but no verified two-device gameplay result.
- Client-trusted gold, inventory, XP and damage make this **unsafe for open public play or monetization**.
- Imported assets may include EO-sourced material with unresolved publishing rights. Do not promote this branch to a public release.
- The old APK's auto-update endpoint is not updated by this build.
- Debug tests are not a guarantee of compatibility with every Android handset.

No Supabase table data or authorization policies are changed by building this APK.
