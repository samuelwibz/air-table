"use client";

import BaseHeader from "../../organisms/base/BaseHeader";
import ViewBar from "~/organisms/base/ViewBar";
import TableDisplay from "~/organisms/base/TableDisplay";
import { api } from "~/trpc/react";
// import { table } from "console";
import TableList from "~/organisms/base/TableList";
import { useState } from "react";
import type { Table } from "@prisma/client";
import { table } from "console";

interface BaseMainPanelProps {
  currentBase: string;
}

export default function BaseMainPanel({ currentBase }: BaseMainPanelProps) {
  const [tables] = api.table.getTables.useSuspenseQuery({ id: currentBase });
  const [select, setSelect] = useState<Table | undefined>(tables[0]);

  const [tableContent] = api.table.getTableContent.useSuspenseQuery({
    id: select?.id,
  });
  return (
    <div id="mainPanel" className="flex w-full flex-col">
      <BaseHeader />
      <TableList tables={tables} setSelect={setSelect} />
      <ViewBar />
      {tableContent && (
        <TableDisplay
          tableId={tableContent.tableId}
          columns={tableContent.columns}
          rows={tableContent.rows}
          cells={tableContent.cells}
        />
      )}
      {/* <Table /> */}
    </div>
  );
}
