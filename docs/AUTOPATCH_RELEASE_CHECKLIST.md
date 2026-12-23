# Sovereign: Pusaka — next APK import and AutoPatch readiness

## When the new APK arrives
1. Keep the original APK as read-only backup; verify ZIP structure and assets under `assets/www/`.
2. Compare SHA-256 against the current `sovereign-pusaka` integration game source.
3. Bring in only changed/new web game assets; preserve all unrelated desktop/Android packaging, Supabase config, and saved data.
4. Validate user-provided asset rights, security and functionality before shipping.
5. Increment the **web game version**, generate a fresh `autopatch/latest.json` and verify all paths and checksums.
6. Publish reviewed game files first, then publish the manifest **last** as a release switch. Do not publish if the site is not deployed or rights are unresolved.
7. Build APK and Windows EXE from this same exact source snapshot.
8. Install-test on two different phones and one Windows PC; verify Realtime with two different accounts, patch retries, airplane mode and rollback.
9. Obtain a persistent privately stored APK signing key before distributed APK updates. Don't expose the key in GitHub or ChatGPT messages.

## What AutoPatch V1 can do
- The Android and Windows wrappers have staged code for SHA-256 verified game **web asset** downloads when the app is opened.
- Updates download to a private staging directory, verify hash and byte length, then atomically switch to a complete new snapshot.
- An offline/error path keeps the installed game rather than corrupting its assets.
- Game server and character records are not touched.
- No content update is actually available until the approved GitHub Pages host serves game files and `autopatch/latest.json`.

## What it cannot do automatically yet
- It cannot silently replace Android package code / permissions; Android may require user approval and matching signing certificates.
- It cannot silently replace Windows EXE / installed native code; this needs a trusted signed installer updater.
- Current player APK V5 has **no AutoPatch code**. This feature begins only after a newly built patch-capable client is installed.
- The APK produced by GitHub debug builds may use different signatures from one run to the next. Set up a stable signing identity before offering in-place upgrades.
- Auto-merge and auto-publish are intentionally disabled for game builds involving unknown third-party asset rights.
- Multiplayer game security and two-client live tests remain separate release blockers.

## Source of truth
`astal90/sovereign-pusaka` is authoritative. The prior `semangat-rimba` repo is no longer required. The old daily watcher may be disabled once migration is accepted.

## Important
Public HTTPS plus SHA-256 prevents ordinary corrupted downloads, but does not replace an independently authenticated release signature if the hosting account is compromised. Signed manifests are recommended before open public distribution.
