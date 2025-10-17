"use client";

import { createContext, useContext } from "react";

export interface DataTableRow {
  id: string;
  [key: string]: unknown;
}

export interface DataTableState<T extends DataTableRow = DataTableRow> {
  data: T[];
  sortField: keyof T | null;
  sortOrder: "asc" | "desc";
  filterValue: string;
  currentPage: number;
  pageSize: number;
  selectedRows: Set<string>;
}

export interface DataTableActions<T extends DataTableRow = DataTableRow> {
  sort: (field: keyof T) => void;
  filter: (value: string) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  selectRow: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
}

export interface DataTableMeta<T extends DataTableRow = DataTableRow> {
  totalRows: number;
  totalPages: number;
  filteredData: T[];
  paginatedData: T[];
}

export interface DataTableContextValue<T extends DataTableRow = DataTableRow> {
  state: DataTableState<T>;
  actions: DataTableActions<T>;
  meta: DataTableMeta<T>;
}

export const DataTableContext = createContext<
  DataTableContextValue<DataTableRow> | undefined
>(undefined);

export function useDataTable<
  T extends DataTableRow = DataTableRow,
>(): DataTableContextValue<T> {
  const context = useContext(DataTableContext);
  if (!context) {
    throw new Error("DataTable.* components must be within DataTable.Provider");
  }
  return context as unknown as DataTableContextValue<T>;
}
