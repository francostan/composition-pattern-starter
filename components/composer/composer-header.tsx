"use client";

import { cn } from "@/lib/utils";
import { useComposer } from "./composer-context";

export function ComposerHeader() {
  const { state, meta } = useComposer();
  const percentage = (state.input.length / meta.maxLength) * 100;

  return (
    <div className="flex items-center justify-between text-sm">
      <span
        className={cn("tabular-nums", percentage > 90 && "text-destructive")}
      >
        {state.input.length} / {meta.maxLength}
      </span>
      {state.attachments.length > 0 && (
        <span className="text-muted-foreground">
          📎 {state.attachments.length}
        </span>
      )}
    </div>
  );
}
