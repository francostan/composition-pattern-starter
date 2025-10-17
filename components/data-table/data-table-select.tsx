"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { TableHead } from "@/components/ui/table";
import { useDataTable } from "./data-table-context";

export function DataTableSelectAll() {
  const { state, actions, meta } = useDataTable();

  const allSelected =
    meta.paginatedData.length > 0 &&
    meta.paginatedData.every((row) => state.selectedRows.has(row.id));

  const someSelected =
    meta.paginatedData.some((row) => state.selectedRows.has(row.id)) &&
    !allSelected;

  return (
    <TableHead className="w-12">
      <Checkbox
        checked={allSelected || someSelected}
        onCheckedChange={(checked) => {
          if (checked) {
            actions.selectAll();
          } else {
            actions.clearSelection();
          }
        }}
      />
    </TableHead>
  );
}
