"use client";

import { Paperclip, Send, X } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useComposer } from "./composer-context";

export function ComposerFooter({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">{children}</div>
  );
}

export function ComposerAttachButton() {
  const { actions, meta } = useComposer();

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

export function ComposerAttachments() {
  const { state, actions } = useComposer();
  if (state.attachments.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {state.attachments.map((file, i) => (
        <Badge key={`${file.name}-${i}`} variant="secondary" className="gap-1">
          {file.name}
          <button
            type="button"
            onClick={() => actions.removeAttachment(i)}
            className="ml-1 hover:text-destructive"
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
    </div>
  );
}

export function ComposerSendButton({
  children = "Send",
}: {
  children?: ReactNode;
}) {
  const { state, actions } = useComposer();
  const canSend =
    (state.input.trim().length > 0 || state.attachments.length > 0) &&
    !state.isSubmitting;

  return (
    <Button
      type="button"
      onClick={actions.submit}
      disabled={!canSend}
      className="touch-manipulation ml-auto"
    >
      {state.isSubmitting ? (
        <span className="animate-pulse">Sending…</span>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" aria-hidden="true" />
          {children}
        </>
      )}
    </Button>
  );
}
