"use client";

import type { ReactNode } from "react";
import { DialogContent } from "@/components/ui/dialog";

export function SettingsContent({ children }: { children: ReactNode }) {
  return <DialogContent>{children}</DialogContent>;
}
