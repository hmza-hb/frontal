import { StatusBar } from "expo-status-bar";
import { Pressable, Switch, Text, View } from "react-native";
import { AuthSession } from "../auth/session";
import {
  askBeforeToolUseLabel,
  cloudInferenceConsentLabel,
  guestCloudLockedHint,
  intelligenceModeSectionLabel,
  localMemoryLabel,
  settingsDestinationTitle,
  syncEnabledLabel,
} from "../branding";
import { IntelligenceMode, UserPreferences } from "../settings/preferences";
import { bestQualityLocked, cloudControlsLocked, intelligenceModeLabel } from "../settings/settingsRules";
import { useSettings } from "../settings/useSettings";
import { PreferencesPort } from "../settings/preferencesPort";
import { settingsStyles } from "../theme/settingsStyles";

export type SettingsDestinationProps = {
  session: AuthSession;
  preferencesPort: PreferencesPort;
};

function ModeButton(props: {
  mode: IntelligenceMode;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  const selectedStyle = props.selected ? settingsStyles.modeButtonSelected : null;
  const disabledStyle = props.disabled ? settingsStyles.modeButtonDisabled : null;
  const textStyle = props.selected ? settingsStyles.modeButtonTextSelected : settingsStyles.modeButtonText;
  return (
    <Pressable
      accessibilityState={{ disabled: props.disabled, selected: props.selected }}
      disabled={props.disabled}
      onPress={props.onSelect}
      style={[settingsStyles.modeButton, selectedStyle, disabledStyle]}
      testID={`settings-mode-${props.mode}`}
    >
      <Text style={textStyle}>{intelligenceModeLabel(props.mode)}</Text>
    </Pressable>
  );
}

function PreferenceSwitch(props: {
  label: string;
  testID: string;
  value: boolean;
  disabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={settingsStyles.row}>
      <Text style={settingsStyles.rowLabel}>{props.label}</Text>
      <Switch
        disabled={props.disabled}
        onValueChange={props.onChange}
        testID={props.testID}
        value={props.value}
      />
    </View>
  );
}

export function SettingsDestination(props: SettingsDestinationProps) {
  const { preferences, saving, persist } = useSettings(props.session, props.preferencesPort);
  if (preferences === null) {
    return (
      <View accessibilityLabel={settingsDestinationTitle()} style={settingsStyles.container} testID="settings-destination">
        <Text style={settingsStyles.title}>{settingsDestinationTitle()}</Text>
        <StatusBar style="light" />
      </View>
    );
  }

  const current = preferences;

  function update(partial: Partial<UserPreferences>): void {
    if (saving) {
      return;
    }
    void persist({ ...current, ...partial });
  }

  const cloudLocked = cloudControlsLocked(props.session);
  const bestLocked = bestQualityLocked(props.session);

  return (
    <View accessibilityLabel={settingsDestinationTitle()} style={settingsStyles.container} testID="settings-destination">
      <Text style={settingsStyles.title}>{settingsDestinationTitle()}</Text>
      <View style={settingsStyles.section}>
        <Text style={settingsStyles.sectionLabel}>{intelligenceModeSectionLabel()}</Text>
        <View style={settingsStyles.modeRow}>
          <ModeButton
            disabled={saving}
            mode="auto"
            onSelect={() => update({ intelligenceMode: "auto" })}
            selected={preferences.intelligenceMode === "auto"}
          />
          <ModeButton
            disabled={saving || bestLocked}
            mode="bestQuality"
            onSelect={() => update({ intelligenceMode: "bestQuality" })}
            selected={preferences.intelligenceMode === "bestQuality"}
          />
          <ModeButton
            disabled={saving}
            mode="privateOffline"
            onSelect={() => update({ intelligenceMode: "privateOffline" })}
            selected={preferences.intelligenceMode === "privateOffline"}
          />
        </View>
      </View>
      <View style={settingsStyles.section}>
        <PreferenceSwitch
          disabled={saving}
          label={localMemoryLabel()}
          onChange={(localMemory) => update({ localMemory })}
          testID="settings-local-memory"
          value={preferences.localMemory}
        />
        <PreferenceSwitch
          disabled={saving}
          label={askBeforeToolUseLabel()}
          onChange={(askBeforeToolUse) => update({ askBeforeToolUse })}
          testID="settings-ask-before-tool"
          value={preferences.askBeforeToolUse}
        />
        <PreferenceSwitch
          disabled={saving || cloudLocked}
          label={cloudInferenceConsentLabel()}
          onChange={(cloudInferenceConsent) => update({ cloudInferenceConsent })}
          testID="settings-cloud-inference"
          value={preferences.cloudInferenceConsent}
        />
        <PreferenceSwitch
          disabled={saving || cloudLocked}
          label={syncEnabledLabel()}
          onChange={(syncEnabled) => update({ syncEnabled })}
          testID="settings-cloud-sync"
          value={preferences.syncEnabled}
        />
        {cloudLocked ? <Text style={settingsStyles.hint}>{guestCloudLockedHint()}</Text> : null}
      </View>
      <StatusBar style="light" />
    </View>
  );
}