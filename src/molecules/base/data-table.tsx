"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

import { useTableMutations } from "~/app/hooks/tableMutations";
import type { Column } from "@prisma/client";

interface DataTableProps<TData, TValue> {
  tableId: string;
  columns: ColumnDef<TData, TValue>[];
  realColumns: Column[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  tableId,
  columns,
  realColumns,
  data,
}: DataTableProps<TData, TValue>) {
  // Please try to reduce repeated values being sent
  // Remove the columns and realColumn and try to convert to one
  // Because we know the columns, we have the tableId so can be removed too

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { createRow } = useTableMutations();

  function addRow() {
    // const columnIds: [string] = columns.slice(1).map((col) => col.accessorKey);
    const columnIds = realColumns.map((col) => col.id);
    createRow.mutate({ tableId: tableId, columns: columnIds });
  }

  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
              {/* <TableHead className="border-0">+</TableHead> */}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell className="" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
          <TableRow>
            <TableCell className="cursor-pointer" onClick={addRow}>
              +
            </TableCell>
            <TableCell colSpan={columns.length - 1}></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
