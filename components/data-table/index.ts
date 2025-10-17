export { DataTableContent } from "./data-table-content";
export { type DataTableRow, useDataTable } from "./data-table-context";
export { DataTablePagination } from "./data-table-pagination";
export { DataTableProvider } from "./data-table-provider";
export { DataTableSearch } from "./data-table-search";
export { DataTableSelectAll } from "./data-table-select";
export { DataTableSortButton } from "./data-table-sort-button";
export {
  DataTableBody,
  DataTableHeader,
  DataTableTable,
} from "./data-table-table";

import { DataTableContent } from "./data-table-content";
import { DataTablePagination } from "./data-table-pagination";
import { DataTableProvider } from "./data-table-provider";
import { DataTableSearch } from "./data-table-search";
import { DataTableSelectAll } from "./data-table-select";
import { DataTableSortButton } from "./data-table-sort-button";
import {
  DataTableBody,
  DataTableHeader,
  DataTableTable,
} from "./data-table-table";

export const DataTable = {
  Provider: DataTableProvider,
  Search: DataTableSearch,
  Table: DataTableTable,
  Header: DataTableHeader,
  Body: DataTableBody,
  SortButton: DataTableSortButton,
  Content: DataTableContent,
  Pagination: DataTablePagination,
  SelectAll: DataTableSelectAll,
};
