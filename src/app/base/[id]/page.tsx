import BaseMainPanel from "../../../templates/base/BaseMainPanel";
import BaseSidePanel from "../../../templates/base/BaseSidePanel";
import { api, HydrateClient } from "~/trpc/server"; // server side TRPC
import { auth } from "~/server/auth";

type Props = {
  params: { id: string };
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function MainPage({ params }: Props) {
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
