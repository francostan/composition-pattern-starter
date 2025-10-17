"use client";

import type { ReactNode } from "react";
import { DialogContent, DialogTitle, VisuallyHidden } from "@/components/ui/dialog";

export function SettingsContent({ children }: { children: ReactNode }) {
  return (
    <DialogContent>
      <VisuallyHidden>
        <DialogTitle>Settings</DialogTitle>
      </VisuallyHidden>
      {children}
    </DialogContent>
  );
}
