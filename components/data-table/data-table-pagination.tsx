"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDataTable } from "./data-table-context";

export function DataTablePagination() {
  const { state, actions, meta } = useDataTable();

  const startRow = (state.currentPage - 1) * state.pageSize + 1;
  const endRow = Math.min(
    state.currentPage * state.pageSize,
    meta.filteredData.length,
  );

  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center gap-4">
        <p className="text-sm text-muted-foreground">
          {state.selectedRows.size > 0 && (
            <span className="font-medium text-foreground">
              {state.selectedRows.size} of {meta.filteredData.length} row(s)
              selected
            </span>
          )}
          {state.selectedRows.size === 0 && (
            <span>
              Showing {startRow} to {endRow} of {meta.filteredData.length}{" "}
              results
            </span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={String(state.pageSize)}
            onValueChange={(value) => actions.setPageSize(Number(value))}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={state.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[5, 10, 20, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={String(pageSize)}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">
            Page {state.currentPage} of {meta.totalPages}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => actions.setPage(state.currentPage - 1)}
              disabled={state.currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => actions.setPage(state.currentPage + 1)}
              disabled={state.currentPage === meta.totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
