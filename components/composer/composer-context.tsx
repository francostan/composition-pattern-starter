"use client";

import { createContext, useContext } from "react";

export interface ComposerState {
  input: string;
  attachments: File[];
  isSubmitting: boolean;
}

export interface ComposerActions {
  update: (
    updater:
      | Partial<ComposerState>
      | ((s: ComposerState) => Partial<ComposerState>),
  ) => void;
  submit: () => void;
  addAttachment: (file: File) => void;
  removeAttachment: (index: number) => void;
  clear: () => void;
  formAction?: (formData: FormData) => void;
}

export interface ComposerMeta {
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  maxLength: number;
  allowedFileTypes: string[];
  formState?: any;
}

export interface ComposerContextValue {
  state: ComposerState;
  actions: ComposerActions;
  meta: ComposerMeta;
}

export const ComposerContext = createContext<ComposerContextValue | undefined>(
  undefined,
);

export function useComposer(): ComposerContextValue {
  const context = useContext(ComposerContext);
  if (!context) {
    throw new Error("Composer.* must be within Composer.Provider");
  }
  return context;
}
