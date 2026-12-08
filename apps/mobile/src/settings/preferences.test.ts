import {
  defaultUserPreferences,
  parseUserPreferences,
  serializeUserPreferences,
} from "./preferences";

test("defaults match product rules", () => {
  expect(defaultUserPreferences()).toEqual({
    intelligenceMode: "auto",
    localMemory: true,
    askBeforeToolUse: true,
    cloudInferenceConsent: false,
    syncEnabled: false,
  });
});

test("round-trips preferences", () => {
  const preferences = defaultUserPreferences();
  preferences.intelligenceMode = "privateOffline";
  const raw = serializeUserPreferences(preferences);
  expect(parseUserPreferences(raw)).toEqual(preferences);
});

test("rejects invalid stored json", () => {
  expect(parseUserPreferences("")).toBeNull();
  expect(parseUserPreferences("{}")).toBeNull();
});