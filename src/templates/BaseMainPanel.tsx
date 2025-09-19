"use client";

import BaseHeader from "../organisms/BaseHeader";
import ViewBar from "~/organisms/ViewBar";
import Table from "~/organisms/TableTest";
import { api } from "~/trpc/react";
import { table } from "console";
import TableList from "~/organisms/TableList";
import { useState } from "react";

interface BaseMainPanelProps {
  currentBase: string;
}

export default function BaseMainPanel({ currentBase }: BaseMainPanelProps) {
  const [tables] = api.table.getTables.useSuspenseQuery({ id: currentBase });
  const [tableContent] = api.table.getTableContent.useSuspenseQuery({
    id: currentBase,
  });
  const [select, setSelect] = useState(tables[0]);
  return (
    <div id="mainPanel" className="flex w-full flex-col">
      <BaseHeader />
      <TableList tables={tables} />
      <ViewBar />
      {tableContent && (
        <Table
          columns={tableContent.columns}
          rows={tableContent.rows}
          cells={tableContent.cells}
        />
      )}
      {/* <Table /> */}
    </div>
  );
}
