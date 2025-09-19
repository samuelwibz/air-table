import DashboardHeader from "~/organisms/dashboard/DashboardHeader";
import DashboardMainPanel from "~/templates/dashboard/DashboardMainPanel";
import DashboardSidePanel from "~/templates/dashboard/DashboardSidePanel";
import { api, HydrateClient } from "~/trpc/server"; // server side TRPC
import { auth } from "~/server/auth";

export default async function DashboardPage() {
  // This section important to keep protected calls consistent or else unauthorized
  // prefetch makes sure you are still in seassion despite refresh
  // Hydrate populated the data to cache so its updated
  // if you didnt do this, it will just call page.tsx all over without the session data so its lost
  const session = await auth();

  if (session?.user) {
    void api.base.getBasesByUser.prefetch();
  }

  return (
    <HydrateClient>
      <div className="flex h-screen flex-row">
        <div className="flex w-full flex-col bg-gray-100">
          <DashboardHeader />
          <div className="flex flex-1 flex-row">
            <DashboardSidePanel />
            <DashboardMainPanel />
          </div>
        </div>
      </div>
    </HydrateClient>
  );
}
