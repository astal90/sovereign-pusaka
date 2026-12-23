# Sovereign: Pusaka — AutoPatch V1 staging

This is the **release preparation** system, not an enabled public update service.

The source of truth is `astal90/sovereign-pusaka`, not `semangat-rimba`.
Each APK the owner supplies will be inspected/extracted and compared before updating the source branch.
The existing 2026-12-23 APK/EXE game source was reconciled and preserved.

## Web-game content updates
`python3 tools/autopatch/build_manifest.py . --version YYYYMMDDHHMM --output autopatch/latest.json`
creates a full hash manifest. Once reviewed, release the manifest and **exact matching game assets** at
`https://astal90.github.io/sovereign-pusaka/`. Never deploy `latest.json` before all its referenced files have passed SHA-256 verification and are available.

Android game-content patching is a separate feature from an Android *application package* update.
For binary package updates, Android still requires user action/approval and stable application ID and signing certificate.
Windows installer updates also require a trusted updater and application signature continuity.

## Security/integrity
- No public auto-publish of downloaded APK contents; audit license/provenance first.
- Validate every relative path and digest; stage complete data and switch atomically; keep rollback.
- Never download arbitrary URLs from the manifest; pin HTTPS origin.
- Never overwrite locally saved user data; Supabase character data stays untouched.
- Never update executable/native code from arbitrary web content.
- Do not deliver unsigned or unreviewed packages as mandatory updates.

## Current blockers
GitHub Pages for the new game has not yet been safely enabled. Full source contains third-party EO-derived assets whose redistribution needs clearance. The Android debug builds have per-run signing keys and cannot be reliably upgraded in place. Configure a **persistent, private signing key** before the first release build and preserve that key.
