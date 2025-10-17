"use client";

import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableRow } from "@/components/ui/table";
import { type DataTableRow, useDataTable } from "./data-table-context";

interface DataTableRowComponentProps<T extends DataTableRow> {
  row: T;
  children: (row: T) => ReactNode;
  selectable?: boolean;
}

export function DataTableRowComponent<T extends DataTableRow>({
  row,
  children,
  selectable,
}: DataTableRowComponentProps<T>) {
  const { state, actions } = useDataTable<T>();
  const isSelected = state.selectedRows.has(row.id);

  return (
    <TableRow data-selected={isSelected}>
      {selectable && (
        <TableCell className="w-12">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => actions.selectRow(row.id)}
          />
        </TableCell>
      )}
      {children(row)}
    </TableRow>
  );
}

export function DataTableContent<T extends DataTableRow>({
  children,
  selectable,
}: {
  children: (row: T) => ReactNode;
  selectable?: boolean;
}) {
  const { meta } = useDataTable<T>();

  if (meta.paginatedData.length === 0) {
    return (
      <TableRow>
        <TableCell
          colSpan={100}
          className="h-24 text-center text-muted-foreground"
        >
          No results found.
        </TableCell>
      </TableRow>
    );
  }

  return (
    <>
      {meta.paginatedData.map((row) => (
        <DataTableRowComponent
          key={row.id}
          row={row as T}
          selectable={selectable}
        >
          {children}
        </DataTableRowComponent>
      ))}
    </>
  );
}
