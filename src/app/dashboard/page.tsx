import DashboardHeader from "~/organisms/DashboardHeader";
import DashboardMainPanel from "~/templates/DashboardMainPanel";
import DashboardSidePanel from "~/templates/DashboardSidePanel";
import { api } from "~/trpc/server";

export default async function DashboardPage() {
  // const bases = await api.base.getBasesByUser.query();

  return (
    <div className="flex h-screen flex-row">
      <div className="flex w-full flex-col bg-gray-100">
        <DashboardHeader />
        <div className="flex flex-1 flex-row">
          <DashboardSidePanel />
          <DashboardMainPanel />
        </div>
      </div>
    </div>
  );
}
