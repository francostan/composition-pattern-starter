import Link from "next/link";
import { Counter } from "@/components/counter";
import { getInitialCount } from "@/lib/db/counter";

// Server Component - fetches initial data from database
export default async function CounterPage() {
  const initialCount = await getInitialCount();
  return (
    <main className="min-h-screen px-12 py-24 max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-gray-400 hover:text-gray-900 mb-24 transition-colors"
      >
        ← Home
      </Link>

      <h1 className="mb-4">Counter</h1>
      <p className="text-technical text-gray-400 mb-16">Beginner</p>

      <p className="text-intro text-gray-600 mb-48 max-w-2xl">
        Simple state management for increment/decrement operations with server
        persistence.
      </p>

      <section className="mb-48">
        <h2 className="text-technical text-gray-400 mb-8">
          Demo
        </h2>
        <div className="border border-gray-200 bg-gray-50 p-16 rounded-lg">
          {/* Standard Next.js 15 pattern: Server data passed as prop */}
          <Counter.Provider initialCount={initialCount}>
            <div className="flex items-center justify-center gap-12">
              <div className="flex gap-4">
                <Counter.Decrement />
                <Counter.Increment />
              </div>
              <Counter.Display />
              <Counter.Reset />
            </div>
          </Counter.Provider>
        </div>
      </section>

      <section>
        <h2 className="text-technical text-gray-400 mb-8">
          LEGO Blocks
        </h2>
        <ul className="space-y-3 text-gray-600">
          <li className="text-small">
            • Provider — State management (pure, reusable)
          </li>
          <li className="text-small">• Display — Shows current count</li>
          <li className="text-small">• Increment — Increment button</li>
          <li className="text-small">• Decrement — Decrement button</li>
          <li className="text-small">• Reset — Reset to initial value</li>
        </ul>
      </section>
    </main>
  );
}
