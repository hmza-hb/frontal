import { useCallback, useMemo } from "react";
import { AuthPort } from "./src/auth/authPort";
import { createAuthPort } from "./src/auth/createAuthPort";
import { createSupabaseAuth } from "./src/auth/supabaseAuth";
import { createSupabaseAuthClient } from "./src/auth/supabaseAuthClient";
import { useAuthActions } from "./src/auth/useAuthActions";
import { preventNativeSplashAutoHide } from "./src/launch/nativeSplash";
import { useLaunchScreen } from "./src/launch/useLaunchScreen";
import { AuthDestination } from "./src/screens/AuthDestination";
import { SettingsDestination } from "./src/screens/SettingsDestination";
import { SplashScreen } from "./src/screens/SplashScreen";
import { createPreferencesPort } from "./src/settings/createPreferencesPort";
import { PreferencesPort } from "./src/settings/preferencesPort";

preventNativeSplashAutoHide();

export type AppProps = {
  auth?: AuthPort;
  preferences?: PreferencesPort;
  persistPreferences?: boolean;
};

export default function App({ auth, preferences, persistPreferences = true }: AppProps) {
  const port = useMemo(() => {
    if (auth !== undefined) {
      return auth;
    }
    return createAuthPort(process.env, (config) => createSupabaseAuth(createSupabaseAuthClient(config)));
  }, [auth]);
  const preferencesPort = useMemo(() => {
    if (preferences !== undefined) {
      return preferences;
    }
    return createPreferencesPort(persistPreferences);
  }, [preferences, persistPreferences]);
  const restoreSession = useCallback(() => port.restoreSession(), [port]);
  const { screen, session, replaceSession } = useLaunchScreen(restoreSession);
  const actions = useAuthActions(port, replaceSession);
  if (screen === "splash") {
    return <SplashScreen />;
  }
  if (session !== null) {
    return <SettingsDestination preferencesPort={preferencesPort} session={session} />;
  }
  if (screen === "auth") {
    return <AuthDestination {...actions} />;
  }
  return <SplashScreen />;
}