"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { SettingsContext, type SettingsState } from "./settings-context";

interface SettingsProviderProps {
  children: ReactNode;
  initialState?: SettingsState;
  onSave?: (data: SettingsState) => void;
}

export function SettingsProvider({
  children,
  initialState = {},
  onSave,
}: SettingsProviderProps) {
  const [state, setState] = useState<SettingsState>(initialState);
  const [isOpen, setIsOpen] = useState(false);

  const update = (key: string, value: string | boolean | number) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const save = () => {
    onSave?.(state);
    setIsOpen(false);
  };

  const reset = () => {
    setState(initialState);
  };

  return (
    <SettingsContext.Provider
      value={{
        state,
        actions: { update, save, reset },
        meta: { isOpen, setIsOpen },
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
