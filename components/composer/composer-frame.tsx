"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ComposerFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col gap-4 p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
