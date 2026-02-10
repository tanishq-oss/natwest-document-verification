// src/store/settingsStore.ts

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface SettingsStore {
  // Continue processing even if a stage fails
  continueOnFailure: boolean;
  setContinueOnFailure: (value: boolean) => void;

  // Other settings can be added here
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      continueOnFailure: true, // Default to true
      setContinueOnFailure: (value) => set({ continueOnFailure: value }),
    }),
    {
      name: "natwest-settings",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
