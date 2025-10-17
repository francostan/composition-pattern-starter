"use client";

import { type ReactNode, useEffect, useMemo, useState } from "react";
import { logger } from "@/lib/educational-logger";
import {
  DataTableContext,
  type DataTableContextValue,
  type DataTableRow,
  type DataTableState,
} from "./data-table-context";

interface DataTableProviderProps<T extends DataTableRow> {
  children: ReactNode;
  data: T[];
  defaultPageSize?: number;
}

export function DataTableProvider<T extends DataTableRow>({
  children,
  data,
  defaultPageSize = 10,
}: DataTableProviderProps<T>) {
  const [state, setState] = useState<DataTableState<T>>({
    data,
    sortField: null,
    sortOrder: "asc",
    filterValue: "",
    currentPage: 1,
    pageSize: defaultPageSize,
    selectedRows: new Set(),
  });

  // Update data when prop changes
  useEffect(() => {
    setState((prev) => ({ ...prev, data }));
  }, [data]);

  // Log component mount
  useEffect(() => {
    logger.patternInfo("DataTable", [
      "Provider → Context with sorting, filtering, pagination",
      "Search → Filter rows by text",
      "Header → Column headers container",
      "SortButton → Clickable column header with sort indicator",
      "Body → Renders rows with current filters/sort/pagination",
      "Row → Individual data row",
      "Cell → Individual cell",
      "Pagination → Page navigation controls",
      "SelectAll → Checkbox to select all visible rows",
      "SelectRow → Checkbox for individual row selection",
    ]);
  }, []);

  // Filtered data
  // Note: useMemo kept here for expensive computation on large datasets
  // Filtering/sorting 1000s of rows is expensive - worth manual optimization
  const filteredData = useMemo(() => {
    if (!state.filterValue) return state.data;

    const searchLower = state.filterValue.toLowerCase();
    return state.data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchLower),
      ),
    );
  }, [state.data, state.filterValue]);

  // Sorted data
  const sortedData = useMemo(() => {
    if (!state.sortField) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[state.sortField as keyof T];
      const bVal = b[state.sortField as keyof T];

      if (aVal === bVal) return 0;

      const comparison = aVal < bVal ? -1 : 1;
      return state.sortOrder === "asc" ? comparison : -comparison;
    });
  }, [filteredData, state.sortField, state.sortOrder]);

  // Paginated data
  const paginatedData = useMemo(() => {
    const start = (state.currentPage - 1) * state.pageSize;
    return sortedData.slice(start, start + state.pageSize);
  }, [sortedData, state.currentPage, state.pageSize]);

  // Total pages
  const totalPages = Math.ceil(sortedData.length / state.pageSize);

  // Actions
  const sort = (field: keyof T) => {
    logger.actionTriggered(
      "DataTable",
      `sort("${String(field)}")`,
      "Sorting toggles between asc → desc → no sort. Data is sorted in memory.",
    );

    setState((prev) => ({
      ...prev,
      sortField: field,
      sortOrder:
        prev.sortField === field && prev.sortOrder === "asc" ? "desc" : "asc",
      currentPage: 1, // Reset to first page
    }));
  };

  const filter = (value: string) => {
    logger.actionTriggered(
      "DataTable",
      "filter()",
      "Searches all columns for matching text. Updates filteredData in real-time.",
    );

    setState((prev) => ({
      ...prev,
      filterValue: value,
      currentPage: 1, // Reset to first page
    }));
  };

  const setPage = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setState((prev) => ({
      ...prev,
      currentPage: page,
    }));
  };

  const setPageSize = (size: number) => {
    setState((prev) => ({
      ...prev,
      pageSize: size,
      currentPage: 1,
    }));
  };

  const selectRow = (id: string) => {
    setState((prev) => {
      const newSelected = new Set(prev.selectedRows);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }

      logger.stateChange(
        "DataTable",
        { selectedCount: newSelected.size },
        "Row selection tracked in Set for O(1) lookup performance",
      );

      return {
        ...prev,
        selectedRows: newSelected,
      };
    });
  };

  const selectAll = () => {
    setState((prev) => {
      const allVisible = new Set(paginatedData.map((row) => row.id));

      logger.actionTriggered(
        "DataTable",
        "selectAll()",
        `Selects all ${allVisible.size} visible rows on current page`,
      );

      return {
        ...prev,
        selectedRows: allVisible,
      };
    });
  };

  const clearSelection = () => {
    logger.actionTriggered(
      "DataTable",
      "clearSelection()",
      "Clears all selected rows",
    );

    setState((prev) => ({
      ...prev,
      selectedRows: new Set(),
    }));
  };

  const value = {
    state,
    actions: {
      sort,
      filter,
      setPage,
      setPageSize,
      selectRow,
      selectAll,
      clearSelection,
    },
    meta: {
      totalRows: state.data.length,
      totalPages,
      filteredData: sortedData,
      paginatedData,
    },
  };

  return (
    <DataTableContext.Provider
      value={value as unknown as DataTableContextValue}
    >
      {children}
    </DataTableContext.Provider>
  );
}
