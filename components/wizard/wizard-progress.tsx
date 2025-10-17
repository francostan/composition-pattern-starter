"use client";

import { useWizard } from "./wizard-context";

export function WizardProgress() {
  const { state, meta } = useWizard();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-xs text-gray-600 uppercase tracking-wider">
        <span>
          Step {state.currentStep} of {state.totalSteps}
        </span>
        <span>{Math.round(meta.progress)}%</span>
      </div>
      <div className="h-px bg-gray-200">
        <div
          className="h-full bg-gray-900 transition-all duration-300"
          style={{ width: `${meta.progress}%` }}
        />
      </div>
    </div>
  );
}
