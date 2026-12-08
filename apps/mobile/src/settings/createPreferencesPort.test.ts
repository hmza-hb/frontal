import { defaultUserPreferences } from "./preferences";
import { createPreferencesPort } from "./createPreferencesPort";

test("memory port saves without async storage", async () => {
  const port = createPreferencesPort(false);
  const preferences = defaultUserPreferences();
  preferences.syncEnabled = true;
  await port.save(preferences);
  expect(await port.load()).toEqual(preferences);
});