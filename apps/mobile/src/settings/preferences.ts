export type IntelligenceMode = "auto" | "bestQuality" | "privateOffline";

export type UserPreferences = {
  intelligenceMode: IntelligenceMode;
  localMemory: boolean;
  askBeforeToolUse: boolean;
  cloudInferenceConsent: boolean;
  syncEnabled: boolean;
};

export const preferencesStorageKey = "frontal.preferences.v1";

export function defaultUserPreferences(): UserPreferences {
  return {
    intelligenceMode: "auto",
    localMemory: true,
    askBeforeToolUse: true,
    cloudInferenceConsent: false,
    syncEnabled: false,
  };
}

export function parseUserPreferences(value: string): UserPreferences | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }
    const record = parsed as Record<string, unknown>;
    const mode = record.intelligenceMode;
    if (mode !== "auto" && mode !== "bestQuality" && mode !== "privateOffline") {
      return null;
    }
    if (
      typeof record.localMemory !== "boolean" ||
      typeof record.askBeforeToolUse !== "boolean" ||
      typeof record.cloudInferenceConsent !== "boolean" ||
      typeof record.syncEnabled !== "boolean"
    ) {
      return null;
    }
    return {
      intelligenceMode: mode,
      localMemory: record.localMemory,
      askBeforeToolUse: record.askBeforeToolUse,
      cloudInferenceConsent: record.cloudInferenceConsent,
      syncEnabled: record.syncEnabled,
    };
  } catch {
    return null;
  }
}

export function serializeUserPreferences(preferences: UserPreferences): string {
  return JSON.stringify(preferences);
}