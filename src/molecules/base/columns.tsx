import type { Column } from "@prisma/client";
import type { ColumnDef } from "@tanstack/react-table";

export function makeColumnDefs(columns: Column[]): ColumnDef<unknown>[] {
  const indexColumn: ColumnDef<unknown> = {
    accessorKey: "index",
    header: "#",
    cell: ({ row }) => row.index + 1, // show row index
  };

  const dataColumns = columns.map((col) => ({
    accessorKey: col.id,
    header: col.name,
    // cell: ({ row }) => row.getValue(col.id),
  }));

  return [indexColumn, ...dataColumns];
}
