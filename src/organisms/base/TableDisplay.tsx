import type { Cell, Column, Row } from "@prisma/client";
import { makeColumnDefs } from "../../molecules/base/columns";
import { DataTable } from "../../molecules/base/data-table";
import type { ColumnDef } from "@tanstack/react-table";

// async function getData(): Promise<Table[]> {
//   // Fetch data from your API here.
//   return [
//     {
//       id: "728ed52f",
//       amount: 100,
//       status: "pending",
//       email: "m@example.com",
//     },
//     // ...
//   ];
// }

// export default async function DemoPage() {

interface TableProps {
  columns: Column[];
  rows: Row[];
  cells: Cell[];
}

export default function TableDisplay({ columns, rows, cells }: TableProps) {
  const columnDefs = makeColumnDefs(columns);

  const data = rows.map((row) => {
    const flattened: Record<string, string> = { id: row.id };

    columns.forEach((col) => {
      const cell = cells.find(
        (c) => c.rowId === row.id && c.columnId === col.id,
      );
      flattened[col.id] = cell?.value ?? "";
    });
    console.log(JSON.stringify(columnDefs));
    console.log(JSON.stringify(flattened));
    return flattened;
  });

  return (
    <div className="flex h-full flex-row">
      <div className="border-r"> This is the sidepanel</div>
      <div></div>
      <div className="container">
        <DataTable columns={columnDefs} data={data} />
      </div>
    </div>
  );
}
