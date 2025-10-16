"use client";

import { cn } from "@/lib/utils";
import { useComposer } from "./composer-context";

export function ComposerInput({
  placeholder = "Type a message…",
}: {
  placeholder?: string;
}) {
  const { state, actions, meta } = useComposer();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      actions.submit();
    }
  };

  return (
    <textarea
      ref={meta.inputRef}
      value={state.input}
      onChange={(e) => actions.update({ input: e.target.value })}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      maxLength={meta.maxLength}
      rows={3}
      disabled={state.isSubmitting}
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2",
        "text-sm ring-offset-background placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50 resize-none",
      )}
      style={{ fontSize: "16px" }}
    />
  );
}
