"use client";

import { cn } from "@/lib/utils";
import { useComposer } from "./composer-context";

/**
 * ComposerHeader - Character count and attachment indicator
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.input changes (needs to show character count)
 * - ✅ Re-renders when state.attachments changes (needs to show count)
 * - Uses state + meta (meta is stable, doesn't trigger re-renders)
 * - Optimized: Only destructures what's needed (no actions)
 */
export function ComposerHeader() {
  const { state, meta } = useComposer(); // State + meta (meta is stable)
  const percentage = (state.input.length / meta.maxLength) * 100;

  return (
    <div className="flex items-center justify-between font-mono text-xs text-gray-600">
      <span
        className={cn("tabular-nums", percentage > 90 && "text-gray-900")}
      >
        {state.input.length} / {meta.maxLength}
      </span>
      {state.attachments.length > 0 && (
        <span className="uppercase tracking-wider">
          {state.attachments.length} Attached
        </span>
      )}
    </div>
  );
}
