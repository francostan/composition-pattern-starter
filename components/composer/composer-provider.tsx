"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { logger } from "@/lib/educational-logger";
import { ComposerContext, type ComposerState } from "./composer-context";
import { sendMessageAction } from "@/lib/actions/composer";

interface ComposerProviderProps {
  children: ReactNode;
  initialDraft?: {
    content: string;
    attachments: string[];
  };
  onSubmit?: (data: {
    message: string;
    attachments: File[];
  }) => void | Promise<void>;
}

export function ComposerProvider({
  children,
  initialDraft = { content: "", attachments: [] },
  onSubmit,
}: ComposerProviderProps) {
  // Simple state initialization from server prop
  const [state, setState] = useState<ComposerState>({
    input: initialDraft.content,
    attachments: [],
    isSubmitting: false,
  });

  const inputRef = useRef<HTMLTextAreaElement>(null);

  // useActionState for form submission
  const [formState, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      logger.serverAction('sendMessageAction', { content: state.input });
      const result = await sendMessageAction(formData);
      if (result.success) {
        setState({ input: '', attachments: [], isSubmitting: false });
      }
      return result;
    },
    null
  );

  // Log component mount - show LEGO blocks
  useEffect(() => {
    logger.clientBoundary("Composer.Provider", "Initialized with server draft");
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
      "Submitting via Server Action with useActionState",
    );

    // If custom onSubmit provided, use it
    if (onSubmit) {
      update({ isSubmitting: true });
      try {
        await onSubmit({
          message: state.input,
          attachments: state.attachments,
        });
        logger.success("Message submitted!", {
          message: state.input,
          attachments: `${state.attachments.length} file(s)`,
        });
        setState({ input: "", attachments: [], isSubmitting: false });
      } catch (error) {
        update({ isSubmitting: false });
        console.error("❌ Failed to submit:", error);
      }
    } else {
      // Use server action via form submission
      logger.actionTriggered("Composer", "submit()", "Using Server Action");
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
    state: {
      ...state,
      isSubmitting: isPending || state.isSubmitting,
    },
    actions: {
      update,
      submit,
      addAttachment,
      removeAttachment,
      clear,
      formAction // Expose form action for Server Components
    },
    meta: {
      inputRef,
      maxLength: 5000,
      allowedFileTypes: ["image/*", "application/pdf"],
      formState,
    },
  };

  return (
    <ComposerContext.Provider value={value}>
      {children}
    </ComposerContext.Provider>
  );
}
