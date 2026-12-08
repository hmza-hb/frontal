import { act, fireEvent, render, screen } from "@testing-library/react-native";
import App from "./App";
import { createMemoryAuth } from "./src/auth/memoryAuth";
import { createMemoryPreferences } from "./src/settings/memoryPreferences";
import { splashHoldMs } from "./src/launch/launchScreen";

jest.mock("./src/launch/nativeSplash", () => ({
  preventNativeSplashAutoHide: jest.fn(),
  hideNativeSplash: jest.fn(() => Promise.resolve()),
}));

test("starts on splash then hands off to auth", async () => {
  jest.useFakeTimers();
  const memory = createMemoryAuth({ cloudSignIn: false });
  render(<App auth={memory.auth} persistPreferences={false} preferences={createMemoryPreferences().port} />);
  expect(screen.getByTestId("splash-screen")).toBeOnTheScreen();
  await act(async () => {
    jest.advanceTimersByTime(splashHoldMs);
  });
  expect(screen.getByTestId("auth-destination")).toBeOnTheScreen();
  expect(screen.getByTestId("auth-guest")).toBeOnTheScreen();
  jest.useRealTimers();
});

test("guest continues to settings without a network call", async () => {
  jest.useFakeTimers();
  const memory = createMemoryAuth({ cloudSignIn: false });
  const prefs = createMemoryPreferences();
  render(<App auth={memory.auth} persistPreferences={false} preferences={prefs.port} />);
  await act(async () => {
    jest.advanceTimersByTime(splashHoldMs);
  });
  await act(async () => {
    fireEvent.press(screen.getByTestId("auth-guest"));
  });
  expect(screen.getByTestId("settings-destination")).toBeOnTheScreen();
  expect(memory.networkCallCount()).toBe(0);
  jest.useRealTimers();
});

test("restores a guest session onto settings", async () => {
  jest.useFakeTimers();
  const memory = createMemoryAuth({ cloudSignIn: false });
  await memory.auth.continueAsGuest();
  render(<App auth={memory.auth} persistPreferences={false} preferences={createMemoryPreferences().port} />);
  await act(async () => {
    jest.advanceTimersByTime(splashHoldMs);
  });
  expect(screen.getByTestId("settings-destination")).toBeOnTheScreen();
  jest.useRealTimers();
});