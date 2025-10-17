"use client";

import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SettingsHeaderProps {
  title?: string;
  description?: string;
}

export function SettingsHeader({
  title = "Settings",
  description = "Manage your account settings and preferences.",
}: SettingsHeaderProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-light mb-2">{title}</h2>
      {description && (
        <p className="text-sm text-gray-600 leading-[1.8]">{description}</p>
      )}
    </div>
  );
}
