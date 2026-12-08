import { useCallback, useEffect, useState } from "react";
import { AuthSession } from "../auth/session";
import { UserPreferences } from "./preferences";
import { PreferencesPort } from "./preferencesPort";
import { applyGuestLocks } from "./settingsRules";

export function useSettings(session: AuthSession, preferencesPort: PreferencesPort) {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void preferencesPort.load().then((loaded) => {
      if (!cancelled) {
        setPreferences(applyGuestLocks(loaded, session));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [preferencesPort, session]);

  const persist = useCallback(
    async (next: UserPreferences) => {
      const normalized = applyGuestLocks(next, session);
      setPreferences(normalized);
      setSaving(true);
      await preferencesPort.save(normalized);
      setSaving(false);
    },
    [preferencesPort, session],
  );

  return { preferences, saving, persist };
}