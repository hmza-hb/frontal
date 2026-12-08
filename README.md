# Frontal

Frontal is a local-first conversational and agentic app for Android, iOS, and web. Conversations, memory, and attachments stay on the device unless you explicitly opt into a cloud capability. **Auto** is the default intelligence mode: frontier models answer when you are signed in, online, and have turned on cloud inference; otherwise the app stays on the device. **Private / Offline** never sends the prompt off the device. **Sync** is a separate, optional encrypted backup.

This repository is the product monorepo: Expo client, optional Go API, OpenAPI contracts, Supabase migrations, Playwright smoke tests, and living design docs.

## What ships today

Version **0.0.0** is a vertical slice through launch, auth, and settings—not full chat yet.

| Flow | Behavior |
| --- | --- |
| Cold start | Native splash → JS splash (800ms) → session restore |
| No session | Google, email, or **Continue as guest** |
| Guest | Full local app path; no Supabase calls for guest entry |
| After auth | **Settings** with persisted toggles (device only) |
| Chat | Milestone M4 |

**Settings (M3):** Intelligence mode (Auto, Best quality, Private / Offline), local memory, ask-before-tool default, cloud inference consent, and cloud sync. Defaults: Auto, inference off, sync off, local memory on. Guests see cloud inference, sync, and Best quality locked.

The optional Go API exposes `GET /v1/health` only. Local use does not require the API or Supabase.

## Quick start

### Prerequisites

- Node.js 20+
- npm
- For native builds: Expo tooling per [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)

### Mobile app

```bash
cd apps/mobile
npm install
cp .env.example .env
```

Set optional Supabase auth (Google and email). Leave empty for guest-only and CI:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

```bash
npm run lint
npm run typecheck
npm test
npm start
```

Web export and smoke test from the repo root:

```bash
npm run export:web --prefix apps/mobile
npm install --prefix e2e
npm test --prefix e2e
```

### Optional API

```bash
cd services/api
go test ./...
golangci-lint run
go run ./cmd/api
```

`GET http://localhost:8080/v1/health` → `{"status":"ok"}`.

### Optional local Supabase

With Docker and the [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase db reset
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for CI gates and migration filename checks.

## Architecture

- **System of record:** the device (SQLite + SQLCipher planned in M4; settings use on-device storage today).
- **Ports:** auth, preferences, and later model, memory, and storage—tests inject fakes; production uses adapters.
- **Cloud:** Supabase Auth for sign-in only in this slice; sync and inference are separate consents and stay off until the user enables them.

Deep design: [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/adr/](docs/adr/). Roadmap: [docs/MILESTONES.md](docs/MILESTONES.md).

## Privacy and security

- Guest mode does not create a cloud identity.
- Signing in does **not** upload existing threads (attach-only semantics when sync ships).
- Cloud inference sends only the **context package** for that turn, not the full archive, when you consent.
- Private / Offline does not promote turns to the cloud.

[docs/SECURITY_MODEL.md](docs/SECURITY_MODEL.md)

## Contributing

One milestone at a time; pull requests stay within **120 counted lines** (see [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)). Run the gates in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) before opening a PR.

## License

Apache-2.0. See [LICENSE](LICENSE).