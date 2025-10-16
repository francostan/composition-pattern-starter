"use client";

import { type ReactNode, useRef, useState } from "react";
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

  // React Compiler optimizes these automatically - no useCallback needed!
  const update = (
    updater:
      | Partial<ComposerState>
      | ((s: ComposerState) => Partial<ComposerState>),
  ) => {
    setState((current) => ({
      ...current,
      ...(typeof updater === "function" ? updater(current) : updater),
    }));
  };

  const submit = async () => {
    if (!state.input.trim() && state.attachments.length === 0) return;

    update({ isSubmitting: true });

    try {
      await onSubmit?.({
        message: state.input,
        attachments: state.attachments,
      });
      setState({ input: "", attachments: [], isSubmitting: false });
    } catch (error) {
      update({ isSubmitting: false });
      console.error("Failed to submit:", error);
    }
  };

  const addAttachment = (file: File) => {
    update((s) => ({ attachments: [...s.attachments, file] }));
  };

  const removeAttachment = (index: number) => {
    update((s) => ({
      attachments: s.attachments.filter((_, i) => i !== index),
    }));
  };

  const clear = () => {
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
