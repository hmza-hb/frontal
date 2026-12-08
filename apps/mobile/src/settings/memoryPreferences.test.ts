import { defaultUserPreferences } from "./preferences";
import { createMemoryPreferences } from "./memoryPreferences";

test("save stays on device", async () => {
  const memory = createMemoryPreferences();
  const preferences = defaultUserPreferences();
  preferences.localMemory = false;
  await memory.port.save(preferences);
  expect(memory.saveCallCount()).toBe(1);
  expect(await memory.port.load()).toEqual(preferences);
});