# Sovereign: Pusaka — verified game source consolidation (2026-12-23)

## Authoritative build sources

User-provided files:
- `CronusUjian.exe` — Windows NSIS installer; contains an Electron `resources/app.asar`.
- `CronusUjian.apk` — Android app; contains `assets/www/`.

Both were inspected at binary level, including extraction of the Windows Electron ASAR.

### Exact comparison
- EXE `resources/app.asar/www/`: **1,097 files**.
- APK `assets/www/`: **1,096 files**.
- Files with matching relative paths: **1,096**.
- Files with different binary contents: **0**.
- Unique EXE-only file: **`.nojekyll`** (zero bytes).
- Unique APK-only files: **0**.

Thus the game content delivered inside both installer types is identical. Treat the imported APK snapshot as the authoritative game runtime for both Windows and Android. The Windows installer includes a separate Electron shell; the APK includes its Android shell.

## Differences from `astal90/semangat-rimba`
Git object-based comparison (older repository main vs the imported APK source):
- Older repository: 273 tracked blobs.
- APK source snapshot: 1,098 tracked blobs (including imported snapshot documentation).
- 178 identical tracked files (Git blob content SHA).
- 33 files share paths but have different content, including important game logic and newer map tiles.
- 62 old files are not present in the APK snapshot, notably build helpers under `alat/`, old map tiles, `hero-f.jpg`, `hero-m.jpg`, and legacy binary release files.

## Consolidation policy
1. Preserve **all APK/EXE web source files unchanged**. Do not overwrite their newer scripts or map tiles with the old repository.
2. Bring back missing nonbinary developer build helpers from the older repository as `alat/`.
3. Preserve the older assets absent from the new build under `legacy/semangat-rimba/`, without activating them in the current game. Exclude obsolete binary installer `app/SovereignPusaka.apk`.
4. Add `.nojekyll` for parity with the Windows archive and GitHub Pages.
5. Retain game code on the integration branch until ownership, functional tests, and deployment/updates are reviewed.

## Separate Android installer problem
Earlier repackaged APKs built and passed v2 signature verification, but user reported `App not installed` on their device. Since GitHub CI success is **not** an install test, diagnose exact `adb install` failure code rather than rebuilding randomly. This source consolidation does not claim to solve that installer error.

## Multiplayer
Supabase project `irvlnounwfkutfitbvzt` is healthy and has character records. Realtime delivery to two authenticated game clients, PvP authority, and public hosting are not yet verified. No production database writes are part of this import.
