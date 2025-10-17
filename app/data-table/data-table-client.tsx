"use client";

import { DataTable } from "@/components/data-table";
import { TableCell } from "@/components/ui/table";
import type { DataTableRow } from "@/components/data-table/data-table-context";

interface User extends DataTableRow {
  name: string;
  email: string;
  role: string;
  status: string;
}

/**
 * Client Component wrapper for DataTable
 * 
 * Why this is needed:
 * - Server Components can't pass functions (like render props) to Client Components
 * - The render prop {(row) => <TableCell>...} must stay in a Client Component
 * - Server Component passes serializable data (users array)
 * - This Client Component handles the rendering logic
 */
export function DataTableClient({ users }: { users: User[] }) {
  return (
    <DataTable.Provider data={users}>
      <div className="space-y-6">
        <DataTable.Search placeholder="Search users..." />
        <DataTable.Table>
          <DataTable.Header>
            <DataTable.SortButton field="name">Name</DataTable.SortButton>
            <DataTable.SortButton field="email">Email</DataTable.SortButton>
            <DataTable.SortButton field="role">Role</DataTable.SortButton>
            <DataTable.SortButton field="status">Status</DataTable.SortButton>
          </DataTable.Header>
          <DataTable.Body>
            <DataTable.Content>
              {(row: User) => (
                <>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.role}</TableCell>
                  <TableCell>{row.status}</TableCell>
                </>
              )}
            </DataTable.Content>
          </DataTable.Body>
        </DataTable.Table>
        <DataTable.Pagination />
      </div>
    </DataTable.Provider>
  );
}
