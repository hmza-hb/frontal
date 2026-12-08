import { defaultUserPreferences, UserPreferences } from "./preferences";
import { PreferencesPort } from "./preferencesPort";

export type MemoryPreferences = {
  port: PreferencesPort;
  saveCallCount: () => number;
};

export function createMemoryPreferences(): MemoryPreferences {
  let stored: UserPreferences = defaultUserPreferences();
  let saves = 0;

  const port: PreferencesPort = {
    load: async () => stored,
    save: async (preferences) => {
      saves += 1;
      stored = preferences;
    },
  };

  return {
    port,
    saveCallCount: () => saves,
  };
}