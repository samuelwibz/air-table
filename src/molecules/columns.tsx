import type { Column } from "@prisma/client";
import type { ColumnDef } from "@tanstack/react-table";

// Suppose your rows are { [columnId: string]: string }
export function makeColumnDefs(columns: Column[]): ColumnDef<any>[] {
  return columns.map((col) => ({
    accessorKey: col.id, // use column.id to match data keys
    header: col.name, // display the name in the table header
    cell: ({ row }) => row.getValue(col.id), // get value by column id
  }));
}
// const columns: ColumnDef<Column>[] = [
//   {
//     id: "index",
//     header: "#",
//     cell: ({ row }) => row.index + 1, // show row index
//   },
//   {
//     accessorKey: "status",
//     header: "Status",
//   },
//   {
//     accessorKey: "email",
//     header: "Email",
//   },
//   {
//     accessorKey: "amount",
//     header: "Amount",
//   },
// ];
