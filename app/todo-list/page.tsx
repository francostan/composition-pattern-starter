import Link from 'next/link'
import { TodoList } from '@/components/todo-list'
import { getTodos } from '@/lib/db/todos'

export default async function TodoListPage() {
  const todos = await getTodos()

  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">
      <Link href="/" className="inline-block text-sm text-neutral-500 hover:text-neutral-900 mb-16 hover:underline">
        ← Home
      </Link>

      <h1 className="text-6xl font-light tracking-tight mb-4">Todo List</h1>
      <p className="text-sm text-neutral-500 mb-6">Intermediate - useOptimistic Showcase</p>

      <p className="text-lg text-neutral-700 mb-24 leading-relaxed">
        Instant UI updates with automatic rollback on errors using React 19&apos;s useOptimistic hook.
      </p>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">Demo</h2>
        <div className="border border-neutral-200 rounded-sm p-12 bg-white">
          <TodoList.Provider initialTodos={todos}>
            <div className="space-y-6">
              <TodoList.Input />
              <TodoList.Items />
            </div>
          </TodoList.Provider>
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">LEGO Blocks</h2>
        <ul className="space-y-2 text-neutral-700">
          <li className="text-sm">• Provider — State with useOptimistic</li>
          <li className="text-sm">• Input — Add new todo</li>
          <li className="text-sm">• Items — List of todos</li>
        </ul>

        <div className="mt-8 p-4 bg-neutral-50 rounded-sm">
          <p className="text-xs text-neutral-600 mb-2">⚡ Key Feature:</p>
          <p className="text-xs text-neutral-500">
            Add/toggle/delete todos instantly - UI updates before server confirms.
            Automatic rollback if server operation fails.
          </p>
        </div>
      </section>
    </main>
  )
}
