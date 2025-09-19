"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { fallbackModeToFallbackField } from "next/dist/lib/fallback";
import { useEffect, useState } from "react";
import { faker } from "@faker-js/faker";

type Person = {
  name: string;
  email: string;
  age: number;
};

const columnHelper = createColumnHelper<Person>();

const data: Person[] = [
  { name: "Jane", email: "Jane@gmail.com", age: 29 },
  { name: "Lore", email: "Lore@gmail.com", age: 32 },
];

// This creates the Columns on your table with Header being the title of the column

const columns = [
  columnHelper.display({
    id: "index",
    header: "#",
    cell: ({ row }) => row.index + 1,
  }),
  columnHelper.accessor("name", {
    header: () => "Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("email", {
    header: () => "Email",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("age", {
    header: () => "Age",
    cell: (info) => info.getValue(),
  }),
];

export default function Table() {
  const [users, setUsers] = useState([
    {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      age: 20,
    },
  ]);

  const table = useReactTable({
    data: users,
    columns,
    debugTable: true,
    getCoreRowModel: getCoreRowModel(),
  });
  const addRow = () => {
    setUsers((prev) => [
      ...prev,
      { name: "", email: "", age: 0 }, // empty row
    ]);
  };
  //   useEffect(() => {});
  return (
    <div className="flex h-full flex-row">
      <div className="border-r"> This is the sidepanel</div>
      <div>
        <table className="border-collapse border border-gray-300">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="border border-gray-300 p-2">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={`border border-gray-300 p-2 ${
                      cell.column.id === "index" ? "text-center" : ""
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}

            <tr className="bg-gray-100">
              <td
                className="cursor-pointer border border-gray-300 p-2 text-center font-bold"
                onClick={addRow}
              >
                +
              </td>
              {columns.slice(1).map((col) => (
                <td key={col.id} className="border border-gray-300 p-2">
                  {/* had the function to add random data here and push to db */}
                </td>
              ))}
            </tr>
          </tbody>
          {/*<tbody>
                {table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="border p-2">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody> */}
        </table>
      </div>
    </div>
  );
}
