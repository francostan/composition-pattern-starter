import Link from "next/link";
import { getSettings } from "@/lib/db/settings";
import { SettingsDemo } from "./settings-demo";

// Server Component - fetches settings from database
export default async function SettingsPage() {
  const userSettings = await getSettings();

  return (
    <main className="min-h-screen px-12 py-24 max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-gray-400 hover:text-gray-900 mb-24 transition-colors"
      >
        ← Home
      </Link>

      <h1 className="mb-4">Settings</h1>
      <p className="text-technical text-gray-400 mb-16">Intermediate</p>

      <p className="text-intro text-gray-600 mb-48 max-w-2xl">
        Complex dialog component with forms and preference management.
      </p>

      <section className="mb-48">
        <h2 className="text-technical text-gray-400 mb-8">
          Demo
        </h2>
        <SettingsDemo userSettings={userSettings} />
      </section>

      <section>
        <h2 className="text-technical text-gray-400 mb-8">
          LEGO Blocks
        </h2>
        <ul className="space-y-3 text-gray-600">
          <li className="text-small">• Provider — Dialog state management</li>
          <li className="text-small">• Trigger — Open button</li>
          <li className="text-small">• Dialog — Modal container</li>
          <li className="text-small">• Header — Title and description</li>
          <li className="text-small">• Content — Main dialog content</li>
          <li className="text-small">• Footer — Action buttons</li>
          <li className="text-small">• ResetButton — Reset to defaults</li>
          <li className="text-small">• SaveButton — Save and close</li>
        </ul>
      </section>
    </main>
  );
}
