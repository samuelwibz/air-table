import type { Cell, Column, Row } from "@prisma/client";
import { makeColumnDefs } from "../../molecules/base/columns";
import { DataTable } from "../../molecules/base/data-table";
import type { ColumnDef } from "@tanstack/react-table";

// format of data
//     [{
//       accessorKey: "728ed52f",
//       columnId1: 100,
//       columnId2: "pending",
//     },]

//  format of column
//     [{
//       accessorKey: "728ed52f",
//       header: ColName1,
//     },]

interface TableProps {
  columns: Column[];
  rows: Row[];
  cells: Cell[];
  tableId: string;
}

export default function TableDisplay({
  tableId,
  columns,
  rows,
  cells,
}: TableProps) {
  const columnDefs = makeColumnDefs(columns);

  const data = rows.map((row) => {
    const flattened: Record<string, string> = { id: row.id };

    // Match col and row id of cells
    columns.forEach((col) => {
      const cell = cells.find(
        (c) => c.rowId === row.id && c.columnId === col.id,
      );
      flattened[col.id] = cell?.value ?? "";
    });
    // console.log(JSON.stringify(columnDefs));
    // console.log(JSON.stringify(flattened));
    return flattened;
  });

  return (
    <div className="flex h-full flex-row">
      <div className="border-r"> This is the sidepanel</div>
      <div></div>
      <div className="container">
        <DataTable
          tableId={tableId}
          realColumns={columns}
          columns={columnDefs}
          data={data}
        />
      </div>
    </div>
  );
}
