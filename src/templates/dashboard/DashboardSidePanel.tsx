"use client";

import CreateBaseButton from "~/molecules/dashboard/CreateBaseButton";
import DashboardSideButton from "~/molecules/dashboard/DashboardSideButton";
import { api } from "~/trpc/react";
import { useBaseMutations } from "~/app/hooks/baseMutations";
import {
  HomeIcon,
  StarIcon,
  Share2Icon,
  PersonIcon,
} from "@radix-ui/react-icons";

export default function DashboardSidePanel() {
  const utils = api.useUtils();
  const { createBase } = useBaseMutations();

  return (
    <div className="box-content flex w-[275px] flex-col border-r border-stone-200 bg-white p-3">
      <div className="flex w-full flex-1 flex-col gap-1">
        <DashboardSideButton
          Icon={HomeIcon}
          label="Home"
          className="bg-gray-100"
        />
        <DashboardSideButton Icon={StarIcon} label="Starred" arrow={true} />
        <DashboardSideButton Icon={Share2Icon} label="Shared" />
        <DashboardSideButton
          Icon={PersonIcon}
          label="Workspace"
          plus={true}
          arrow={true}
        />
      </div>
      <div className="flex border-t border-stone-200">
        <CreateBaseButton
          onCreate={(data) => {
            createBase.mutate(data);
          }}
        />
      </div>
    </div>
  );
}
