import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  defaultUserPreferences,
  parseUserPreferences,
  preferencesStorageKey,
  serializeUserPreferences,
  UserPreferences,
} from "./preferences";
import { PreferencesPort } from "./preferencesPort";

export function createAsyncStoragePreferences(): PreferencesPort {
  return {
    load: async () => {
      const raw = await AsyncStorage.getItem(preferencesStorageKey);
      if (raw === null) {
        return defaultUserPreferences();
      }
      const parsed = parseUserPreferences(raw);
      if (parsed === null) {
        return defaultUserPreferences();
      }
      return parsed;
    },
    save: async (preferences: UserPreferences) => {
      await AsyncStorage.setItem(preferencesStorageKey, serializeUserPreferences(preferences));
    },
  };
}