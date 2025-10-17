"use client";

import { cn } from "@/lib/utils";
import { useComposer } from "./composer-context";

/**
 * ComposerInput - Text input area
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.input changes (controlled input)
 * - ✅ Re-renders when state.isSubmitting changes (disabled state)
 * - Uses state + actions + meta
 * - This MUST re-render for controlled input to work
 */
export function ComposerInput({
  placeholder = "Type a message…",
}: {
  placeholder?: string;
}) {
  const { state, actions, meta } = useComposer(); // All needed for controlled input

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
      rows={4}
      disabled={state.isSubmitting}
      className="min-h-[120px] w-full bg-transparent border border-gray-200 px-4 py-3 text-sm resize-none placeholder:text-gray-400 text-gray-900 leading-[1.8] focus:outline-none focus:border-gray-900 transition-colors disabled:opacity-40 rounded-md"
      style={{ fontSize: "16px" }}
    />
  );
}
