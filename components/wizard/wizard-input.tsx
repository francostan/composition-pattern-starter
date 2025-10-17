"use client";

import { useWizard } from "./wizard-context";
import { Input } from "@/components/ui/input";

interface WizardInputProps {
  field: string;
  label?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}

export function WizardInput({
  field,
  label,
  type = "text",
  placeholder,
  required,
}: WizardInputProps) {
  const { state, actions } = useWizard();

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-small font-medium text-gray-900">
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}
      <Input
        type={type}
        value={state.formData[field] || ""}
        onChange={(e) => actions.updateField(field, e.target.value)}
        placeholder={placeholder}
      />
      {state.errors[field] && (
        <p className="text-xs text-red-600">{state.errors[field]}</p>
      )}
    </div>
  );
}
