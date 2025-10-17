import Link from "next/link";
import { ConsoleTips } from "@/components/console-tips";

export default function HomePage() {
  return (
    <>
      <ConsoleTips />
      <main className="min-h-screen px-12 py-32 max-w-4xl mx-auto">
        <h1 className="text-hero mb-16">
          Composition Pattern Starter
        </h1>

        <p className="text-intro text-gray-600 mb-8 max-w-2xl">
          A minimal collection of composable React patterns with Next.js 15
          Server Components
        </p>

        <div className="flex gap-6 mb-48 text-technical text-gray-400">
          <span>Server Actions</span>
          <span>useOptimistic</span>
          <span>Suspense</span>
        </div>

        <nav className="space-y-32">
          <section>
            <h2 className="text-technical text-gray-400 mb-12">
              Beginner
            </h2>
            <div className="space-y-12">
              <Link href="/counter" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Counter
                  </span>
                  <span className="text-technical text-gray-400">
                    Server Persistence
                  </span>
                </div>
                <p className="text-small text-gray-600">
                  Simple state management with server actions
                </p>
              </Link>
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-12">
              Intermediate
            </h2>
            <div className="space-y-12">
              <Link href="/composer" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Composer
                  </span>
                  <span className="text-technical text-gray-400">useActionState</span>
                </div>
                <p className="text-small text-gray-600">
                  Message composer with draft persistence
                </p>
              </Link>

              <Link href="/todo-list" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Todo List
                  </span>
                  <span className="text-technical text-gray-400">useOptimistic</span>
                </div>
                <p className="text-small text-gray-600">
                  Instant UI updates with optimistic rendering
                </p>
              </Link>

              <Link href="/settings" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Settings
                  </span>
                  <span className="text-technical text-gray-400">Form Actions</span>
                </div>
                <p className="text-small text-gray-600">
                  User preferences with server validation
                </p>
              </Link>
            </div>
          </section>

          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-12">
              Advanced
            </h2>
            <div className="space-y-12">
              <Link href="/re-render-demo" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Re-render Demo
                  </span>
                  <span className="text-technical text-gray-400">
                    Compiler Optimization
                  </span>
                </div>
                <p className="text-small text-gray-600">
                  Live visualization of React Compiler optimization
                </p>
              </Link>

              <Link href="/data-table" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Data Table
                  </span>
                  <span className="text-technical text-gray-400">Optimistic CRUD</span>
                </div>
                <p className="text-small text-gray-600">
                  Sortable table with instant updates
                </p>
              </Link>

              <Link href="/wizard" className="block group">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-2xl font-light group-hover:opacity-60 transition-opacity">
                    Wizard
                  </span>
                  <span className="text-technical text-gray-400">
                    Multi-Step Forms
                  </span>
                </div>
                <p className="text-small text-gray-600">
                  Complex multi-step flows with progress tracking
                </p>
              </Link>
            </div>
          </section>
        </nav>

        <div className="mt-48 pt-12 border-t border-gray-100">
          <Link
            href="/comparison"
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            View Pattern Comparison →
          </Link>
        </div>
      </main>
    </>
  );
}
