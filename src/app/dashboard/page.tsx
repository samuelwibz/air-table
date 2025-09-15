"use client";

import DashboardHeader from "~/organisms/DashboardHeader";
import DashboardMainPanel from "~/templates/DashboardMainPanel";
import DashboardSidePanel from "~/templates/DashboardSidePanel";

export default function DashboardPage() {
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
