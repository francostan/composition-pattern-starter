"use client";

import { createContext, useContext } from "react";

export interface WizardState {
  currentStep: number;
  totalSteps: number;
  completedSteps: Set<number>;
  formData: Record<string, any>;
  errors: Record<string, string>;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

export interface WizardActions {
  next: () => void;
  previous: () => void;
  goToStep: (step: number) => void;
  completeStep: (step: number) => void;
  reset: () => void;
  updateField: (field: string, value: any) => void;
  setFieldError: (field: string, error: string) => void;
  clearErrors: () => void;
}

export interface WizardMeta {
  isFirstStep: boolean;
  isLastStep: boolean;
  progress: number;
}

export interface WizardContextValue {
  state: WizardState;
  actions: WizardActions;
  meta: WizardMeta;
}

export const WizardContext = createContext<WizardContextValue | undefined>(
  undefined,
);

export function useWizard(): WizardContextValue {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error("Wizard.* components must be within Wizard.Provider");
  }
  return context;
}
