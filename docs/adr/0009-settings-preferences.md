# ADR 0009: Settings preferences on device

Date: 2026-12-08
Status: accepted

## Context

M3 needs a settings screen that persists intelligence mode, memory, permission defaults, cloud-inference consent, and sync. Chat and SQLCipher are later milestones. Guest must not enable cloud capabilities. Saves must not call the network.

## Decision

- UserPreferences holds intelligence mode, local memory, ask-before-tool default, cloud-inference consent, and sync. Defaults are Auto, local memory on, ask before tool use, inference consent off, and sync off.
- PreferencesPort is the only persistence path. Tests inject an in-memory store that records whether a save attempted a network call.
- Production uses AsyncStorage under one versioned key. M4 may move the same shape into SQLCipher without changing the port.
- Settings UI receives the signed-in or guest session. Cloud inference, sync, and Best quality controls are locked for guest.
- Saving a toggle writes locally only.

## Alternatives

- Storing preferences in Supabase profile rows. Rejected because the device is the system of record and sync is optional and off by default.
- Skipping persistence until SQLCipher. Rejected because M3 requires surviving process death for toggles.
- Letting guest toggle cloud inference with a warning only. Rejected because guest has no cloud identity.

## Consequences

Chat and agent milestones read preferences through the port. Wire-up for sync and frontier inference happens in later milestones. The settings screen has no chat navigation yet.