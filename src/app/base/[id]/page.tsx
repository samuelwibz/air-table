import BaseMainPanel from "../../../templates/base/BaseMainPanel";
import BaseSidePanel from "../../../templates/base/BaseSidePanel";
import { api, HydrateClient } from "~/trpc/server"; // server side TRPC
import { auth } from "~/server/auth";

interface MainPageProps {
  params: { id: string };
}

export default async function MainPage({ params }: MainPageProps) {
  // const session = await auth();

  // if (session?.user) {
  //   void api.table.getTableContent.prefetch();
  // }

  return (
    <HydrateClient>
      <div className="flex h-screen flex-row">
        <BaseSidePanel />
        <BaseMainPanel currentBase={params.id} />
      </div>
    </HydrateClient>
  );
}
