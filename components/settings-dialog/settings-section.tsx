"use client";

import type { ReactNode } from "react";

interface SettingsSectionProps {
  title?: string;
  children: ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <div className="space-y-3">
      {title && <h3 className="font-semibold text-sm">{title}</h3>}
      <div className="space-y-3">{children}</div>
    </div>
  );
}
