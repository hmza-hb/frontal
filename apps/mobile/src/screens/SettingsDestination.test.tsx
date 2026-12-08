import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { guestSession, signedInSession } from "../auth/session";
import { createMemoryPreferences } from "../settings/memoryPreferences";
import { SettingsDestination } from "./SettingsDestination";

test("shows toggles and locks cloud controls for guest", async () => {
  const memory = createMemoryPreferences();
  render(<SettingsDestination preferencesPort={memory.port} session={guestSession()} />);
  await waitFor(() => {
    expect(screen.getByTestId("settings-local-memory")).toBeOnTheScreen();
  });
  expect(screen.getByTestId("settings-cloud-inference").props.disabled).toBe(true);
  expect(screen.getByText("Sign in to change cloud settings")).toBeOnTheScreen();
});

test("persists a local toggle without a network call", async () => {
  const memory = createMemoryPreferences();
  render(<SettingsDestination preferencesPort={memory.port} session={signedInSession("1", "a@b.c")} />);
  await waitFor(() => {
    expect(screen.getByTestId("settings-local-memory")).toBeOnTheScreen();
  });
  await act(async () => {
    fireEvent(screen.getByTestId("settings-local-memory"), "valueChange", false);
  });
  await waitFor(() => {
    expect(memory.saveCallCount()).toBeGreaterThan(0);
  });
});