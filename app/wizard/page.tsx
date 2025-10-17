"use client";

import Link from "next/link";
import { Wizard, useWizard } from "@/components/wizard";

function WizardReview() {
  const { state } = useWizard();

  return (
    <div className="border border-gray-200 rounded-lg p-6 space-y-3 bg-gray-50">
      <p className="text-small">
        <span className="text-gray-500 font-mono text-xs uppercase tracking-wider">
          Name:
        </span>{" "}
        <span className="text-gray-900">
          {state.formData.fullName || "Not provided"}
        </span>
      </p>
      <p className="text-small">
        <span className="text-gray-500 font-mono text-xs uppercase tracking-wider">
          Email:
        </span>{" "}
        <span className="text-gray-900">
          {state.formData.email || "Not provided"}
        </span>
      </p>
      <p className="text-small">
        <span className="text-gray-500 font-mono text-xs uppercase tracking-wider">
          Company:
        </span>{" "}
        <span className="text-gray-900">
          {state.formData.company || "Not provided"}
        </span>
      </p>
      <p className="text-small">
        <span className="text-gray-500 font-mono text-xs uppercase tracking-wider">
          Role:
        </span>{" "}
        <span className="text-gray-900">
          {state.formData.role || "Not provided"}
        </span>
      </p>
    </div>
  );
}

export default function WizardPage() {
  return (
    <main className="min-h-screen px-12 py-24 max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-gray-400 hover:text-gray-900 mb-24 transition-colors"
      >
        ← Home
      </Link>

      <h1 className="mb-4">Wizard</h1>
      <p className="text-technical text-gray-400 mb-16">Advanced</p>

      <p className="text-intro text-gray-600 mb-48 max-w-2xl">
        Multi-step flow management for onboarding, checkout, and complex forms.
      </p>

      <section className="mb-48">
        <h2 className="text-technical text-gray-400 mb-8">Demo</h2>
        
        <div className="border border-gray-200 bg-gray-50 p-12 rounded-lg">
          <Wizard.Provider
            totalSteps={3}
            onComplete={(data) => {
              console.log("Wizard completed with data:", data);
            }}
          >
            <div className="space-y-12">
              {/* Steps Indicator */}
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <Wizard.Steps />
              </div>

              {/* Progress Bar */}
              <Wizard.Progress />

              {/* Content Area */}
              <div className="min-h-[300px] bg-white border border-gray-200 rounded-lg p-8">
                <Wizard.Step step={1}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-light mb-2">
                        Account Information
                      </h3>
                      <p className="text-small text-gray-600">
                        Let's start with your basic information
                      </p>
                    </div>
                    <div className="space-y-4">
                      <Wizard.Input
                        field="fullName"
                        label="Full Name"
                        placeholder="John Doe"
                      />
                      <Wizard.Input
                        field="email"
                        label="Email"
                        type="email"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </Wizard.Step>

                <Wizard.Step step={2}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-light mb-2">
                        Company Details
                      </h3>
                      <p className="text-small text-gray-600">
                        Tell us about your organization
                      </p>
                    </div>
                    <div className="space-y-4">
                      <Wizard.Input
                        field="company"
                        label="Company Name"
                        placeholder="Acme Corp"
                      />
                      <Wizard.Input
                        field="role"
                        label="Role"
                        placeholder="Software Engineer"
                      />
                    </div>
                  </div>
                </Wizard.Step>

                <Wizard.Step step={3}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-light mb-2">All Done</h3>
                      <p className="text-small text-gray-600">
                        Review your information and submit
                      </p>
                    </div>
                    <WizardReview />
                  </div>
                </Wizard.Step>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <Wizard.PreviousButton />
                <div className="flex gap-3">
                  <Wizard.NextButton />
                  <Wizard.SubmitButton />
                </div>
              </div>
            </div>
          </Wizard.Provider>
        </div>
      </section>

      <section>
        <h2 className="text-technical text-gray-400 mb-8">LEGO Blocks</h2>
        <ul className="space-y-3 text-gray-600">
          <li className="text-small">• Provider — Multi-step state management</li>
          <li className="text-small">• Steps — Visual step indicators</li>
          <li className="text-small">• Step — Individual step container</li>
          <li className="text-small">• Progress — Linear progress bar</li>
          <li className="text-small">• Navigation — Button container</li>
          <li className="text-small">• NextButton — Advance step</li>
          <li className="text-small">• PreviousButton — Go back</li>
          <li className="text-small">• SubmitButton — Complete wizard</li>
        </ul>
      </section>
    </main>
  );
}
