"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useWizard } from "./wizard-context";

interface WizardNavigationProps {
  children?: ReactNode;
}

export function WizardNavigation({ children }: WizardNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4 pt-6 border-t border-gray-200">
      {children || (
        <>
          <WizardPreviousButton />
          <div className="flex gap-3">
            <WizardNextButton />
            <WizardSubmitButton />
          </div>
        </>
      )}
    </div>
  );
}

interface WizardPreviousButtonProps {
  children?: ReactNode;
}

export function WizardPreviousButton({ children }: WizardPreviousButtonProps) {
  const { state, actions } = useWizard();

  if (state.currentStep === 1) {
    return <div />;
  }

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={actions.previous}
      disabled={!state.canGoPrevious}
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      {children || "Previous"}
    </Button>
  );
}

interface WizardNextButtonProps {
  children?: ReactNode;
  onClick?: () => void;
}

export function WizardNextButton({ children, onClick }: WizardNextButtonProps) {
  const { state, actions, meta } = useWizard();

  const handleClick = () => {
    onClick?.();
    actions.next();
  };

  if (meta.isLastStep) {
    return null;
  }

  return (
    <Button type="button" onClick={handleClick} disabled={!state.canGoNext} variant="default">
      {children || "Next"}
      <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
  );
}

interface WizardSubmitButtonProps {
  children?: ReactNode;
  onClick?: () => void;
}

export function WizardSubmitButton({
  children,
  onClick,
}: WizardSubmitButtonProps) {
  const { state, actions, meta } = useWizard();

  if (!meta.isLastStep) {
    return null;
  }

  const handleClick = () => {
    actions.completeStep(state.currentStep);
    onClick?.();
  };

  return (
    <Button type="button" onClick={handleClick} variant="default">
      <Check className="mr-2 h-4 w-4" />
      {children || "Complete"}
    </Button>
  );
}
