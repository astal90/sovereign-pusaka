# Realtime two-tab smoke test — development only

This test exercises **Presence** and **Broadcast** with an isolated topic `diagnostic:sovereign:<room>`. It does **not** test the full game, character ownership, PvP authority, production authentication or a second physical device.

## Run locally (Windows)

1. Clone/check out the branch `test/multiplayer-preflight-20261223` into a local folder with Git for Windows.
2. From that folder, launch a web server (Python available): `py -m http.server 8765`.
3. Open `http://localhost:8765/tests/realtime-diagnostic.html` in two browser tabs; enter the **same** test room code in both.
4. Click **Join test room** in both tabs; both should show `SUBSCRIBED` and participant count 2.
5. In one tab click **Send ping**. The other tab should show **PING RECEIVED**.
6. Click **Leave** to disconnect. No game/player data is modified.

The URL is not yet hosted by GitHub Pages: that deployment is deliberately deferred for source ownership review. Do not enable public game deployment to run this test.

## Interpretation
- `SUBSCRIBED` + participant count 2 + ping received: isolated public-channel Realtime works between two tabs, **not yet a full two-player game test**.
- `TIMED_OUT` or `CHANNEL_ERROR`: inspect browser Network and Realtime settings.
- No `SUBSCRIBED`: verify correct project URL, enabled publishable key, browser access to WSS, and project Realtime feature settings.
- If anonymous channels are not permitted by the project settings, this test may fail by design: do **not** weaken global settings to force it to pass.

**Security reminder:** The imported client uses public channel configuration and client-trusted gameplay state. Before opening multiplayer to the public, implement a private topic + authorization plan and server-validated progression/economy/combat, then run a real two-user test.

## Backend inspection (2026-12-23)
The Supabase project is healthy. The audit found 2 auth accounts and 2 characters, and RLS enabled on `public.watak`. Read-only Realtime log inspection found `POST /api/broadcast - Sent 202` entries, which show server acceptance only and **cannot** prove delivery to a recipient.
