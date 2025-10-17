export { useWizard } from "./wizard-context";
export {
  WizardNavigation,
  WizardNextButton,
  WizardPreviousButton,
  WizardSubmitButton,
} from "./wizard-navigation";
export { WizardProgress } from "./wizard-progress";
export { WizardProvider } from "./wizard-provider";
export { WizardStep } from "./wizard-step";
export { WizardSteps } from "./wizard-steps";
export { WizardInput } from "./wizard-input";

import {
  WizardNavigation,
  WizardNextButton,
  WizardPreviousButton,
  WizardSubmitButton,
} from "./wizard-navigation";
import { WizardProgress } from "./wizard-progress";
import { WizardProvider } from "./wizard-provider";
import { WizardStep } from "./wizard-step";
import { WizardSteps } from "./wizard-steps";
import { WizardInput } from "./wizard-input";

export const Wizard = {
  Provider: WizardProvider,
  Steps: WizardSteps,
  Step: WizardStep,
  Navigation: WizardNavigation,
  NextButton: WizardNextButton,
  PreviousButton: WizardPreviousButton,
  SubmitButton: WizardSubmitButton,
  Progress: WizardProgress,
  Input: WizardInput,
};
