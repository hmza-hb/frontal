import { act, renderHook, waitFor } from "@testing-library/react-native";
import { guestSession } from "../auth/session";
import { createMemoryPreferences } from "./memoryPreferences";
import { useSettings } from "./useSettings";

test("loads and saves on device", async () => {
  const memory = createMemoryPreferences();
  const session = guestSession();
  const { result } = renderHook(() => useSettings(session, memory.port));
  await waitFor(() => {
    expect(result.current.preferences?.localMemory).toBe(true);
  });
  await act(async () => {
    const prefs = result.current.preferences;
    if (prefs !== null) {
      await result.current.persist({ ...prefs, localMemory: false });
    }
  });
  expect(memory.saveCallCount()).toBe(1);
  expect(result.current.preferences?.localMemory).toBe(false);
});