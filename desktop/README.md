# Sovereign: Pusaka Desktop

The Windows EXE supplied by the project owner was inspected as an NSIS installer containing Electron `resources/app.asar`. Its `www/` game files matched the uploaded Android APK **byte-for-byte** (1,096 matching files). The original Electron wrapper additionally contained `main.js`, `package.json`, `icon.png`, and `muat.jpg`.

This folder provides a **maintainable reconstructed Electron shell** based on the original wrapper. It is not a claim that the original installer binary was copied or that a new Windows release has been tested. It loads the current repo's game web assets and disables remote updates until the new release server is validated.

To prepare a Windows build, copy the active game web files (excluding `android/`, `desktop/`, `legacy/`, `tests/`, `docs/`, `alat/`, `.git/`, `.github/`) into `desktop/www/`. Then install the declared desktop dependencies and build with `npm run pack:win`. The game UI still requires an English-only localization pass.

The old game assets are archived for reference under `legacy/semangat-rimba/`, not copied into the current runtime. Check third-party asset redistribution rights before publishing any build.

**Do not reuse old installers, private signing keys, or unverified auto-update URLs.**
