import { AuthSession } from "../auth/session";
import { IntelligenceMode, UserPreferences } from "./preferences";

export function guestSessionActive(session: AuthSession): boolean {
  return session.kind === "guest";
}

export function cloudControlsLocked(session: AuthSession): boolean {
  return guestSessionActive(session);
}

export function bestQualityLocked(session: AuthSession): boolean {
  return guestSessionActive(session);
}

export function applyGuestLocks(preferences: UserPreferences, session: AuthSession): UserPreferences {
  if (!guestSessionActive(session)) {
    return preferences;
  }
  return {
    ...preferences,
    intelligenceMode: preferences.intelligenceMode === "bestQuality" ? "auto" : preferences.intelligenceMode,
    cloudInferenceConsent: false,
    syncEnabled: false,
  };
}

export function intelligenceModeLabel(mode: IntelligenceMode): string {
  if (mode === "auto") {
    return "Auto";
  }
  if (mode === "bestQuality") {
    return "Best quality";
  }
  return "Private / Offline";
}