# One-time stable Android signing setup (owner only)

The Android APK V4/V5 test builds were signed with GitHub runner debug keys. **Do not distribute them as the long-term public update chain.** A new GitHub runner may have a different debug signing certificate, making in-place installation fail.

Before the first broad test with other players:
1. Choose one permanent Android application ID (the pilot currently uses `com.astal90.sovereignpusaka.autopatchpilot`; choose the final `com.astal90.sovereignpusaka` before public release).
2. On a trusted personal computer with Java JDK, generate **one** private keystore. Keep an offline backup.
3. Add these encrypted GitHub Actions repository secrets through GitHub Settings → Secrets and variables → Actions:
   - `SP_KEYSTORE_BASE64`: entire private keystore file encoded as base64, never pasted in chat.
   - `SP_KEYSTORE_PASSWORD`
   - `SP_KEY_ALIAS`
   - `SP_KEY_PASSWORD`
4. Use the manually triggered `Prepare signed Android release` workflow. Confirm application ID, version code, and `apksigner verify`.
5. Keep the **same keystore and package ID** for every future update; increment Android `versionCode` for each new APK.

Android does not allow ordinary third-party apps to silently replace their own APKs without appropriate platform privileges: players must generally approve installer updates. Web-game patching inside private app storage is different and does not require Android package installation.

Never commit keystores, passwords, personal player data, or production service-role keys. If a signing key is lost, direct APK upgrades may be impossible without a signing key rotation mechanism supported by the distribution channel.
