"use client";

import { type ReactNode, useEffect, useState } from "react";
import { logger } from "@/lib/educational-logger";
import { WizardContext } from "./wizard-context";

interface WizardProviderProps {
  children: ReactNode;
  totalSteps: number;
  initialStep?: number;
  initialData?: Record<string, any>;
  onComplete?: (data: Record<string, any>) => void;
}

export function WizardProvider({
  children,
  totalSteps,
  initialStep = 1,
  initialData = {},
  onComplete,
}: WizardProviderProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [formData, setFormData] = useState<Record<string, any>>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Log component mount
  useEffect(() => {
    logger.patternInfo("Wizard", [
      "Provider → State management for multi-step flow",
      "Steps → Visual progress indicator",
      "Step → Individual step content container",
      "StepIndicator → Single step in progress bar",
      "Navigation → Next/Previous/Submit buttons",
      "NextButton → Advance to next step",
      "PreviousButton → Go back to previous step",
      "SubmitButton → Complete wizard on last step",
    ]);
  }, []);

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;
  const canGoPrevious = currentStep > 1;
  const canGoNext = currentStep < totalSteps;
  const progress = (currentStep / totalSteps) * 100;

  const next = () => {
    if (canGoNext) {
      logger.actionTriggered(
        "Wizard",
        "next()",
        `Moving from step ${currentStep} to ${currentStep + 1}. Current step marked as completed.`,
      );

      setCompletedSteps((prev) => new Set(prev).add(currentStep));
      setCurrentStep((prev) => prev + 1);
    }
  };

  const previous = () => {
    if (canGoPrevious) {
      logger.actionTriggered(
        "Wizard",
        "previous()",
        `Moving back from step ${currentStep} to ${currentStep - 1}.`,
      );

      setCurrentStep((prev) => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      logger.actionTriggered(
        "Wizard",
        `goToStep(${step})`,
        "Jumping directly to a specific step. Useful for step indicators.",
      );

      setCurrentStep(step);
    }
  };

  const completeStep = (step: number) => {
    setCompletedSteps((prev) => {
      const newSet = new Set(prev);
      newSet.add(step);

      logger.stateChange(
        "Wizard",
        { completedSteps: Array.from(newSet) },
        "Completed steps tracked in Set for O(1) lookup.",
      );

      return newSet;
    });
  };

  const reset = () => {
    logger.actionTriggered(
      "Wizard",
      "reset()",
      "Resetting wizard to initial state.",
    );

    setCurrentStep(initialStep);
    setCompletedSteps(new Set());
    setFormData(initialData);
    setErrors({});
  };

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors((prev) => {
        const { [field]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const setFieldError = (field: string, error: string) => {
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const clearErrors = () => {
    setErrors({});
  };

  // Handle completion
  useEffect(() => {
    if (isLastStep && completedSteps.has(totalSteps)) {
      logger.success("Wizard completed!", {
        totalSteps,
        completedSteps: Array.from(completedSteps),
        formData,
      });

      onComplete?.(formData);
    }
  }, [isLastStep, completedSteps, totalSteps, formData, onComplete]);

  const value = {
    state: {
      currentStep,
      totalSteps,
      completedSteps,
      formData,
      errors,
      canGoNext,
      canGoPrevious,
    },
    actions: {
      next,
      previous,
      goToStep,
      completeStep,
      reset,
      updateField,
      setFieldError,
      clearErrors,
    },
    meta: {
      isFirstStep,
      isLastStep,
      progress,
    },
  };

  return (
    <WizardContext.Provider value={value}>{children}</WizardContext.Provider>
  );
}
