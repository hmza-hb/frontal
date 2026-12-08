import { guestSession, signedInSession } from "../auth/session";
import { defaultUserPreferences } from "./preferences";
import { applyGuestLocks, cloudControlsLocked, bestQualityLocked } from "./settingsRules";

test("guest locks cloud controls", () => {
  expect(cloudControlsLocked(guestSession())).toBe(true);
  expect(cloudControlsLocked(signedInSession("1", "a@b.c"))).toBe(false);
  expect(bestQualityLocked(guestSession())).toBe(true);
});

test("guest preferences clear cloud flags", () => {
  const prefs = defaultUserPreferences();
  prefs.cloudInferenceConsent = true;
  prefs.syncEnabled = true;
  prefs.intelligenceMode = "bestQuality";
  const locked = applyGuestLocks(prefs, guestSession());
  expect(locked.cloudInferenceConsent).toBe(false);
  expect(locked.syncEnabled).toBe(false);
  expect(locked.intelligenceMode).toBe("auto");
});