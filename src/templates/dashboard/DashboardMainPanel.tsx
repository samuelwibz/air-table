"use client";

import Link from "next/link";
import BaseObject from "~/organisms/dashboard/BaseObject";
import { api } from "~/trpc/react"; //react is the client side trpc, whilest server is server side

export default function DashboardMainPanel() {
  const [bases] = api.base.getBasesByUser.useSuspenseQuery();

  return (
    <div className="flex h-full flex-1 flex-col bg-[#F9FAFB] px-12 pt-8">
      <div className="flex pb-6 text-3xl font-bold">Home</div>
      <div className="grid grid-cols-3 gap-3">
        {(bases ?? []).map((base) => (
          <BaseObject key={base.id} data={base} />
        ))}

        {/* <Link
          href="/base" // will need to change based on database later
          className="group flex cursor-pointer items-center gap-4 rounded-lg border border-stone-200 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md"
        >
          <div className="size-[56px] rounded-2xl bg-black"></div>
          <div>
            <div>Example Base</div>
            <div> Date: x/x/x</div>
          </div>
          <div className="opacity-0 group-hover:opacity-100"></div>
        </Link> */}
      </div>
    </div>
  );
}
