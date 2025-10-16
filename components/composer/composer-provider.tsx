"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { logger } from "@/lib/educational-logger";
import { ComposerContext, type ComposerState } from "./composer-context";

interface ComposerProviderProps {
  children: ReactNode;
  onSubmit?: (data: {
    message: string;
    attachments: File[];
  }) => void | Promise<void>;
  initialState?: Partial<ComposerState>;
}

export function ComposerProvider({
  children,
  onSubmit,
  initialState = {},
}: ComposerProviderProps) {
  const [state, setState] = useState<ComposerState>({
    input: "",
    attachments: [],
    isSubmitting: false,
    ...initialState,
  });

  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Log component mount - show LEGO blocks
  useEffect(() => {
    logger.patternInfo("Composer", [
      "Provider → Context provider with state management",
      "Frame → Container with card styling",
      "Header → Character count display",
      "Input → Textarea with keyboard shortcuts",
      "Footer → Button container",
      "AttachButton → File picker button",
      "Attachments → File list with remove",
      "SendButton → Submit with loading state",
    ]);
  }, []);

  // React Compiler optimizes these automatically - no useCallback needed!
  const update = (
    updater:
      | Partial<ComposerState>
      | ((s: ComposerState) => Partial<ComposerState>),
  ) => {
    setState((current) => {
      const newState = {
        ...current,
        ...(typeof updater === "function" ? updater(current) : updater),
      };

      logger.stateChange(
        "Composer",
        newState,
        "State updates are immutable - we create new objects, never mutate existing ones",
      );

      return newState;
    });
  };

  const submit = async () => {
    if (!state.input.trim() && state.attachments.length === 0) return;

    logger.actionTriggered(
      "Composer",
      "submit()",
      "Actions are functions in context that modify state or trigger side effects",
    );

    update({ isSubmitting: true });

    try {
      await onSubmit?.({
        message: state.input,
        attachments: state.attachments,
      });

      logger.success("Message submitted!", {
        message: state.input,
        attachments: `${state.attachments.length} file(s)`,
      });

      setState({ input: "", attachments: [], isSubmitting: false });

      console.log("%c💡 State reset after successful submit", "color: #f59e0b");
    } catch (error) {
      update({ isSubmitting: false });
      console.error("❌ Failed to submit:", error);
    }
  };

  const addAttachment = (file: File) => {
    logger.actionTriggered(
      "Composer",
      "addAttachment()",
      "Adding file to state.attachments array. Array is spread, not mutated.",
    );
    update((s) => ({ attachments: [...s.attachments, file] }));
  };

  const removeAttachment = (index: number) => {
    logger.actionTriggered(
      "Composer",
      "removeAttachment()",
      "Filtering array to remove item. Original array is not mutated.",
    );
    update((s) => ({
      attachments: s.attachments.filter((_, i) => i !== index),
    }));
  };

  const clear = () => {
    logger.actionTriggered(
      "Composer",
      "clear()",
      "Resetting all state to initial values",
    );
    setState({ input: "", attachments: [], isSubmitting: false });
  };

  const value = {
    state,
    actions: { update, submit, addAttachment, removeAttachment, clear },
    meta: {
      inputRef,
      maxLength: 5000,
      allowedFileTypes: ["image/*", "application/pdf"],
    },
  };

  return (
    <ComposerContext.Provider value={value}>
      {children}
    </ComposerContext.Provider>
  );
}
