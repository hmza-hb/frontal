import { UserPreferences } from "./preferences";

export type PreferencesPort = {
  load(): Promise<UserPreferences>;
  save(preferences: UserPreferences): Promise<void>;
};