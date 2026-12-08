# Changelog

## Unreleased

M2 login and guest plus M3 settings. No product release.

- Splash restores a session, then Google, email, or guest. Both paths continue to settings with persisted toggles on device only.
- Defaults: Auto intelligence, local memory on, ask before tool use, cloud inference off, sync off. Guest cannot enable cloud inference, sync, or Best quality.
- Tradeoff: preferences use AsyncStorage until SQLCipher lands in M4. Sync and frontier inference toggles persist locally but are not wired to network yet.

## 0.0.0

Foundation only. No product release.

- Cursor rules, living docs, and ADRs describe a local system of record and an Auto intelligence default.
- The Expo app renders a placeholder. The Go API answers `GET /v1/health`.
- Tradeoff: the client and the API are scaffolded before any chat exists, so the gates are real and the product is not.