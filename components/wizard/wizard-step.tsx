"use client";

import type { ReactNode } from "react";
import { useWizard } from "./wizard-context";

interface WizardStepProps {
  step: number;
  children: ReactNode;
}

export function WizardStep({ step, children }: WizardStepProps) {
  const { state } = useWizard();

  if (state.currentStep !== step) {
    return null;
  }

  return <div className="animate-in fade-in-50 duration-300">{children}</div>;
}
