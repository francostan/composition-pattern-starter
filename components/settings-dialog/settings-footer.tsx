"use client";

import type { ReactNode } from "react";
import { DialogFooter } from "@/components/ui/dialog";

export function SettingsFooter({ children }: { children: ReactNode }) {
  return <DialogFooter>{children}</DialogFooter>;
}
