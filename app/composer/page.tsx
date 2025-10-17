import Link from "next/link";
import { Composer } from "@/components/composer";
import { getDraft } from "@/lib/db/messages";

// Server Component - fetches initial draft from database
export default async function ComposerPage() {
  const draft = await getDraft();

  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-neutral-500 hover:text-neutral-900 mb-16 hover:underline"
      >
        ← Home
      </Link>

      <h1 className="text-6xl font-light tracking-tight mb-4">Composer</h1>
      <p className="text-sm text-neutral-500 mb-6">Intermediate</p>

      <p className="text-lg text-neutral-700 mb-24 leading-relaxed">
        Rich text composer with file attachments, draft persistence, and Server
        Actions.
      </p>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Demo
        </h2>
        <div className="border border-neutral-200 rounded-sm p-12 bg-white">
          {/* Standard Next.js 15 pattern: Server data passed as prop */}
          <Composer.Provider initialDraft={draft}>
            <Composer.Frame>
              <Composer.Header />
              <Composer.Input placeholder="Compose your message..." />
              <Composer.Footer>
                <Composer.AttachButton />
                <Composer.Attachments />
                <Composer.SendButton />
              </Composer.Footer>
            </Composer.Frame>
          </Composer.Provider>
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          LEGO Blocks
        </h2>
        <ul className="space-y-2 text-neutral-700">
          <li className="text-sm">
            • Provider — Form state with useActionState
          </li>
          <li className="text-sm">• Frame — Container layout</li>
          <li className="text-sm">• Header — Title section</li>
          <li className="text-sm">• Input — Textarea field</li>
          <li className="text-sm">• Footer — Action buttons</li>
          <li className="text-sm">• AttachButton — File attachment</li>
          <li className="text-sm">• Attachments — Files list</li>
          <li className="text-sm">• SendButton — Submit button</li>
        </ul>

        <div className="mt-8 p-4 bg-neutral-50 rounded-sm">
          <p className="text-xs text-neutral-600 mb-2">🏗️ Architecture:</p>
          <p className="text-xs text-neutral-500">
            Server Component → Composer.Provider (direct prop) → LEGO blocks
          </p>
        </div>
      </section>
    </main>
  );
}
