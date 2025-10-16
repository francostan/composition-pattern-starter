"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSettings } from "./settings-context";

interface SettingsTextFieldProps {
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
}

export function SettingsTextField({
  name,
  label,
  type = "text",
  placeholder,
}: SettingsTextFieldProps) {
  const { state, actions } = useSettings();
  const value = (state[name] as string) || "";

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        value={value}
        onChange={(e) => actions.update(name, e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
