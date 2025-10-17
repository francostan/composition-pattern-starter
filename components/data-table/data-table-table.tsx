"use client";

import type { ReactNode } from "react";
import { Table, TableBody, TableHeader, TableRow } from "@/components/ui/table";

interface DataTableTableProps {
  children: ReactNode;
}

export function DataTableTable({ children }: DataTableTableProps) {
  return (
    <div className="rounded-md border">
      <Table>{children}</Table>
    </div>
  );
}

interface DataTableHeaderProps {
  children: ReactNode;
}

export function DataTableHeader({ children }: DataTableHeaderProps) {
  return (
    <TableHeader>
      <TableRow>{children}</TableRow>
    </TableHeader>
  );
}

interface DataTableBodyProps {
  children: ReactNode;
}

export function DataTableBody({ children }: DataTableBodyProps) {
  return <TableBody>{children}</TableBody>;
}
