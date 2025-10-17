"use client";

import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { TableHead } from "@/components/ui/table";
import { type DataTableRow, useDataTable } from "./data-table-context";

interface DataTableSortButtonProps<T extends DataTableRow> {
  field: keyof T;
  children: ReactNode;
}

export function DataTableSortButton<T extends DataTableRow>({
  field,
  children,
}: DataTableSortButtonProps<T>) {
  const { state, actions } = useDataTable<T>();

  const isSorted = state.sortField === field;
  const SortIcon = isSorted
    ? state.sortOrder === "asc"
      ? ArrowUp
      : ArrowDown
    : ChevronsUpDown;

  return (
    <TableHead>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => actions.sort(field)}
        className="h-8 font-mono text-xs uppercase tracking-wider text-gray-600 hover:text-gray-900"
      >
        {children}
        <SortIcon className="ml-2 h-3 w-3" />
      </Button>
    </TableHead>
  );
}
