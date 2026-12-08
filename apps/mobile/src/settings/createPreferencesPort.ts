import { createAsyncStoragePreferences } from "./asyncStoragePreferences";
import { createMemoryPreferences } from "./memoryPreferences";
import { PreferencesPort } from "./preferencesPort";

export function createPreferencesPort(useAsyncStorage: boolean): PreferencesPort {
  if (useAsyncStorage) {
    return createAsyncStoragePreferences();
  }
  return createMemoryPreferences().port;
}