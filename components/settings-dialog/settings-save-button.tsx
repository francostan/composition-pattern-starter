"use client";

import { Button } from "@/components/ui/button";
import { useSettings } from "./settings-context";

interface SettingsSaveButtonProps {
  children?: string;
}

export function SettingsSaveButton({
  children = "Save changes",
}: SettingsSaveButtonProps) {
  const { actions } = useSettings();

  return (
    <Button type="button" onClick={actions.save}>
      {children}
    </Button>
  );
}
