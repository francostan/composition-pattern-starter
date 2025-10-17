"use client";

import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWizard } from "./wizard-context";

export function WizardSteps() {
  const { state, actions } = useWizard();

  return (
    <div className="flex items-start w-full">
      {Array.from({ length: state.totalSteps }, (_, i) => i + 1).map(
        (step, index) => (
          <Fragment key={step}>
            {/* Step container */}
            <div className="flex flex-col items-center">
              {/* Circle button */}
              <button
                type="button"
                onClick={() => actions.goToStep(step)}
                className={cn(
                  "relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-200",
                  state.currentStep === step &&
                    "border-gray-900 bg-gray-900 text-white shadow-md",
                  state.completedSteps.has(step) &&
                    state.currentStep !== step &&
                    "border-gray-300 bg-gray-100 text-gray-600",
                  state.currentStep !== step &&
                    !state.completedSteps.has(step) &&
                    "border-gray-200 bg-white text-gray-400 hover:border-gray-300",
                )}
              >
                {state.completedSteps.has(step) &&
                state.currentStep !== step ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="font-mono text-sm font-medium">{step}</span>
                )}
              </button>

              {/* Label directly below circle */}
              <div className="mt-3 text-technical text-gray-400 whitespace-nowrap">
                Step {step}
              </div>
            </div>

            {/* Connector line between steps */}
            {index < state.totalSteps - 1 && (
              <div className="flex-1 flex items-start pt-6 px-3">
                <div
                  className={cn(
                    "w-full h-0.5 transition-colors duration-200",
                    state.completedSteps.has(step)
                      ? "bg-gray-900"
                      : "bg-gray-200",
                  )}
                />
              </div>
            )}
          </Fragment>
        ),
      )}
    </div>
  );
}
