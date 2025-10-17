"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * ComposerFrame - Container layout for composer
 * 
 * Re-render behavior:
 * - ❌ NEVER re-renders (doesn't consume context)
 * - Pure presentational component
 * - Only re-renders when children prop changes from parent
 * - Perfect example: Container components don't need context
 */
export function ComposerFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  // No context usage - this is a pure container
  return (
    <div
      className={cn(
        "border border-gray-200 bg-white p-8 space-y-6 rounded-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}
