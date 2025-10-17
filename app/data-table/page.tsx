import Link from "next/link";
import { getUsers } from "@/lib/data";
import { DataTableClient } from "./data-table-client";

// Server Component - fetches data directly (follows our pattern!)
export default async function DataTablePage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen px-8 py-16 max-w-5xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-neutral-500 hover:text-neutral-900 mb-16 hover:underline"
      >
        ← Home
      </Link>

      <h1 className="text-6xl font-light tracking-tight mb-4">Data Table</h1>
      <p className="text-sm text-neutral-500 mb-6">Advanced</p>

      <p className="text-lg text-neutral-700 mb-24 leading-relaxed">
        Advanced table with sorting, filtering, and pagination capabilities.
      </p>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Demo
        </h2>
        <div className="border border-neutral-200 rounded-sm p-12 bg-white">
          {/* Client Component handles render props */}
          <DataTableClient users={users} />
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          LEGO Blocks
        </h2>
        <ul className="space-y-2 text-neutral-700">
          <li className="text-sm">• Provider — Complex state management</li>
          <li className="text-sm">• Search — Full-text search input</li>
          <li className="text-sm">• Table/Header/Body — Layout structure</li>
          <li className="text-sm">• SortButton — Sortable column headers</li>
          <li className="text-sm">• Content — Row renderer with generics</li>
          <li className="text-sm">• Pagination — Page controls</li>
        </ul>
      </section>
    </main>
  );
}
