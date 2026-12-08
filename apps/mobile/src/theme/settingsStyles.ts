import { StyleSheet } from "react-native";
import { launchBackground, launchForeground } from "./launchColors";

export const settingsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: launchBackground,
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  title: {
    color: launchForeground,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    color: launchForeground,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
    opacity: 0.8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  rowLabel: {
    color: launchForeground,
    fontSize: 16,
    flex: 1,
    paddingRight: 12,
  },
  modeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  modeButton: {
    borderColor: launchForeground,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  modeButtonSelected: {
    backgroundColor: launchForeground,
  },
  modeButtonDisabled: {
    opacity: 0.4,
  },
  modeButtonText: {
    color: launchForeground,
    fontSize: 14,
  },
  modeButtonTextSelected: {
    color: launchBackground,
  },
  hint: {
    color: launchForeground,
    fontSize: 13,
    opacity: 0.7,
    marginTop: 8,
  },
});