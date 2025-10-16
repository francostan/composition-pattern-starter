"use client";

import { Button } from "@/components/ui/button";
import { useSettings } from "./settings-context";

interface SettingsResetButtonProps {
  children?: string;
}

export function SettingsResetButton({
  children = "Reset",
}: SettingsResetButtonProps) {
  const { actions } = useSettings();

  return (
    <Button type="button" variant="outline" onClick={actions.reset}>
      {children}
    </Button>
  );
}
