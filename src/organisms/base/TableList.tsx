import type { Table } from "@prisma/client";
import { Button } from "~/components/ui/button";

interface TableListProps {
  tables: Table[];
  setSelect: (table: Table) => void;
}

export default function TableList({ tables, setSelect }: TableListProps) {
  return (
    <div className="flex h-[32px] flex-row gap-2">
      {(tables ?? []).map((table) => (
        <Button
          className="bg-amber-300"
          key={table.id}
          onClick={() => {
            setSelect(table);
            console.log(`Moved to table: ${table.id}`);
          }}
        >
          {table.name}
        </Button>

        // <div
        //   className="bg-amber-300"
        //   key={table.id}
        //   onClick={() => setSelect(table)}
        // >
        //   {table.name}
        // </div>
      ))}
    </div>
  );
}
