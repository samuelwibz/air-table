import BaseMainPanel from "../../../templates/base/BaseMainPanel";
import BaseSidePanel from "../../../templates/base/BaseSidePanel";
import { HydrateClient } from "~/trpc/server"; // server side TRPC

interface MainPageProps {
  params: Promise<{ id: string }>;
}

export default async function MainPage({ params }: MainPageProps) {
  // const session = await auth();
  const { id } = await params;
  // if (session?.user) {
  //   void api.table.getTableContent.prefetch();
  // }

  return (
    <HydrateClient>
      <div className="flex h-screen flex-row">
        <BaseSidePanel />
        <BaseMainPanel currentBase={id} />
      </div>
    </HydrateClient>
  );
}
