"use client";

import type { ReactNode } from "react";
import { Dialog } from "@/components/ui/dialog";
import { useSettings } from "./settings-context";

export function SettingsDialog({ children }: { children: ReactNode }) {
  const { meta } = useSettings();
  return (
    <Dialog open={meta.isOpen} onOpenChange={meta.setIsOpen}>
      {children}
    </Dialog>
  );
}
