# Sovereign: Pusaka — Android Release V1

Release app built from the reviewed game update snapshot `202612240124` and bundled AutoPatch V1.

| Field | Release value |
|---|---|
| Gradle task | `assembleRelease` (NOT `assembleDebug`) |
| Package ID | `com.astal90.sovereignpusaka` |
| versionName | `1.0.0` |
| versionCode | `100` |
| minSdk | `24` |
| targetSdk | `35` |
| App label | `Sovereign: Pusaka` |
| Signature | APK Signature Scheme v2 and v3, RSA 3072-bit |
| Release signer certificate SHA-256 | `B7:ED:4D:24:0F:18:88:DE:4B:D7:47:41:C0:8B:49:6D:8E:44:DF:30:9F:26:A3:6E:65:B7:87:E2:36:94:A7:5D` |
| Final signed APK SHA-256 | `b39c7571538681dcdc831f5fb91db5498910ed05a55779f83280cccdf36f26ab` |

The unsigned Release build was produced in GitHub Actions run `51489697783`, aligned in the runner, and **signed outside the public GitHub repository** using a newly generated private PKCS12 signing identity. `apksigner verify --verbose --print-certs` passed v2 and v3 verification.

## Critical update requirements

- Keep `applicationId=com.astal90.sovereignpusaka` unchanged.
- Increase `versionCode` strictly monotonically above `100` for every native APK release.
- **Always sign future APKs with the exact same private PKCS12 signing key**. Do not assume the GitHub Actions default debug certificate will match.
- The owner has the signing key backup delivered separately in their private chat. Never place the PKCS12 file or its password in this repository, a public Actions artifact, logs, issues, or attachments shared with players.
- Game asset/content patches via AutoPatch can update without Android package installation, provided the patch host contains a newer reviewed manifest and assets. Existing manifest `202612240124` matches this release's bundled game, so no update is expected until a newer game version is published.
- Android **native** upgrades cannot be silently installed by an ordinary sideloaded app. Android may require user approval to install a new APK.
- This official app ID differs from all earlier `...test`, `...mobiletrial3`, `...integrationv4`, and `...autopatchpilot` package IDs. The Release V1 app therefore installs separately from earlier trials. Character credentials in Supabase can be used in the new app, subject to authentication configuration.
- Automated build/signing verification is not the same as real-device gameplay testing, multiplayer testing, or successful patch download testing.

## Testing before wide rollout

Test on at least two Android phones: install, icon/name, game launch, Supabase login, same-map multiplayer, chat, restart, patch-host check, offline fallback and no unintended save loss. 
