import type { Table } from "@prisma/client";

interface TableListProps {
  tables: Table[];
}

export default function TableList({ tables }: TableListProps) {
  return (
    <div className="flex h-[32px] flex-row gap-2">
      {(tables ?? []).map((table) => (
        <div className="bg-amber-300" key={table.id}>
          {table.name}
        </div>
      ))}
    </div>
  );
}
