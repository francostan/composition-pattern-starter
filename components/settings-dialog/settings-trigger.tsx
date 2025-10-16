"use client";

import type { ReactNode } from "react";
import { DialogTrigger } from "@/components/ui/dialog";

export function SettingsTrigger({ children }: { children: ReactNode }) {
  return <DialogTrigger asChild>{children}</DialogTrigger>;
}
