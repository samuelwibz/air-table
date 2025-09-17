import { columns, type Table } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Table[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    // ...
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="flex h-full flex-row">
      <div className="border-r"> This is the sidepanel</div>
      <div></div>
      <div className="container">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
