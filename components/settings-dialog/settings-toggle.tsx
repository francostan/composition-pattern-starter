"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "./settings-context";

interface SettingsToggleProps {
  name: string;
  label: string;
  description?: string;
}

export function SettingsToggle({
  name,
  label,
  description,
}: SettingsToggleProps) {
  const { state, actions } = useSettings();
  const checked = (state[name] as boolean) || false;

  return (
    <div className="flex items-center justify-between">
      <div className="space-y-0.5">
        <Label htmlFor={name}>{label}</Label>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <Switch
        id={name}
        checked={checked}
        onCheckedChange={(checked) => actions.update(name, checked)}
      />
    </div>
  );
}
