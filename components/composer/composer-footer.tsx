"use client";

import { Paperclip, Send, X } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useComposer } from "./composer-context";

/**
 * ComposerFooter - Container for buttons
 * 
 * Re-render behavior:
 * - ❌ NEVER re-renders (doesn't consume context)
 * - Pure container component
 */
export function ComposerFooter({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">{children}</div>
  );
}

/**
 * ComposerAttachButton - File attachment button
 * 
 * Re-render behavior:
 * - ❌ NEVER re-renders on input changes (only uses actions + meta)
 * - Actions are compiler-stable
 * - Meta never changes
 * - Perfect optimization: Button doesn't re-render when typing
 */
export function ComposerAttachButton() {
  const { actions, meta } = useComposer(); // Only actions + meta - stable!

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      asChild
      className="touch-manipulation"
    >
      <label aria-label="Attach file">
        <input
          type="file"
          onChange={(e) =>
            Array.from(e.target.files || []).forEach(actions.addAttachment)
          }
          accept={meta.allowedFileTypes.join(",")}
          multiple
          className="sr-only"
        />
        <Paperclip className="h-4 w-4" />
      </label>
    </Button>
  );
}

/**
 * ComposerAttachments - List of attached files
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.attachments changes (needs to show files)
 * - ❌ Doesn't re-render on input changes (only watches attachments)
 * - Uses state + actions
 */
export function ComposerAttachments() {
  const { state, actions } = useComposer(); // State for attachments, actions for remove
  if (state.attachments.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {state.attachments.map((file, i) => (
        <Badge key={`${file.name}-${i}`} variant="secondary" className="gap-2">
          {file.name}
          <button
            type="button"
            onClick={() => actions.removeAttachment(i)}
            className="hover:opacity-60 transition-opacity"
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
    </div>
  );
}

/**
 * ComposerSendButton - Submit button with validation
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.input changes (needs to check if can send)
 * - ✅ Re-renders when state.attachments changes (validation)
 * - ✅ Re-renders when state.isSubmitting changes (loading state)
 * - Uses state for validation + actions for submit
 * 
 * Supports two modes:
 * - With formAction: Wraps in <form> for Server Actions
 * - Without formAction: Uses onClick handler for custom submit
 */
export function ComposerSendButton({
  children = "Send",
}: {
  children?: ReactNode;
}) {
  const { state, actions } = useComposer();
  const canSend =
    (state.input.trim().length > 0 || state.attachments.length > 0) &&
    !state.isSubmitting;

  const buttonContent = state.isSubmitting ? (
    <span className="font-mono text-xs uppercase tracking-wider">Sending…</span>
  ) : (
    <>
      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
      {children}
    </>
  );

  // If using Server Action, wrap in form
  if (actions.formAction) {
    return (
      <form action={actions.formAction} className="ml-auto">
        <input type="hidden" name="content" value={state.input} />
        <Button
          type="submit"
          disabled={!canSend}
          variant="default"
        >
          {buttonContent}
        </Button>
      </form>
    );
  }

  // Otherwise use onClick handler
  return (
    <Button
      type="button"
      onClick={actions.submit}
      disabled={!canSend}
      variant="default"
      className="ml-auto"
    >
      {buttonContent}
    </Button>
  );
}
