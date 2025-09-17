import Table from "~/organisms/Table";
import BaseHeader from "../organisms/BaseHeader";
import ViewBar from "~/organisms/ViewBar";
import TableTest from "~/organisms/TableTest";

export default function BaseMainPanel() {
  return (
    <div id="mainPanel" className="flex w-full flex-col">
      <BaseHeader />
      <div className="h-[32px] bg-amber-200">Panel1</div>

      <ViewBar />
      {/* <TableTest /> */}
      <Table />
    </div>
  );
}
