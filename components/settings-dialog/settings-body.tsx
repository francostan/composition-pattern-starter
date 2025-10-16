"use client";

import type { ReactNode } from "react";

export function SettingsBody({ children }: { children: ReactNode }) {
  return <div className="space-y-4 py-4">{children}</div>;
}
