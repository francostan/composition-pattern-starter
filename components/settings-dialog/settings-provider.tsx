"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { logger } from "@/lib/educational-logger";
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

  // Log component mount - show all 13 LEGO blocks
  useEffect(() => {
    logger.patternInfo("Settings", [
      "Provider → Context provider with flexible state",
      "Dialog → Modal wrapper (radix-ui)",
      "Trigger → Button to open dialog",
      "Content → Dialog content wrapper",
      "Header → Title and description",
      "Body → Form fields container",
      "Section → Grouped fields with title",
      "TextField → Text/email/password input",
      "Toggle → Switch/checkbox field",
      "Footer → Button container",
      "ResetButton → Reset to initialState",
      "SaveButton → Save and close",
      "useSettings() → Hook to access context",
    ]);
  }, []);

  const update = (key: string, value: string | boolean | number) => {
    const newState = { ...state, [key]: value };
    setState(newState);

    logger.stateChange(
      "Settings",
      newState,
      `Field "${key}" updated. All components using useSettings() can access this change.`,
    );
  };

  const save = () => {
    logger.actionTriggered(
      "Settings",
      "save()",
      "Calls onSave callback with current state, then closes dialog",
    );

    logger.success("Settings saved!", state);

    onSave?.(state);
    setIsOpen(false);
  };

  const reset = () => {
    logger.actionTriggered(
      "Settings",
      "reset()",
      "Resets state back to initialState - useful for Cancel/Reset buttons",
    );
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
