"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDataTable } from "./data-table-context";

interface DataTableSearchProps {
  placeholder?: string;
}

export function DataTableSearch({
  placeholder = "Search...",
}: DataTableSearchProps) {
  const { state, actions } = useDataTable();

  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        type="text"
        placeholder={placeholder}
        value={state.filterValue}
        onChange={(e) => actions.filter(e.target.value)}
        className="pl-11 h-12"
      />
    </div>
  );
}
