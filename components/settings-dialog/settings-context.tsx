"use client";

import { createContext, useContext } from "react";

export interface SettingsState {
  [key: string]: string | boolean | number;
}

export interface SettingsActions {
  update: (key: string, value: string | boolean | number) => void;
  save: () => void;
  reset: () => void;
}

export interface SettingsMeta {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export interface SettingsContextValue {
  state: SettingsState;
  actions: SettingsActions;
  meta: SettingsMeta;
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined,
);

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("Settings.* must be within Settings.Provider");
  }
  return context;
}
