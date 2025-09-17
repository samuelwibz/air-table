"use client";

import {
  HomeIcon,
  StarIcon,
  Share2Icon,
  PersonIcon,
  PlusIcon,
} from "@radix-ui/react-icons";
import DashboardSideButton from "~/molecules/DashboardSideButton";
import { api } from "~/trpc/react";

export default function DashboardSidePanel() {
  const utils = api.useUtils();
  const name = "Unknown";
  const createBase = api.base.createBase.useMutation({
    onSuccess: async () => {
      await utils.base.invalidate();
    },
  });

  function onClick() {
    createBase.mutate({ text: name });
  }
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
        <button className="mt-4 mb-2 flex flex-1 cursor-pointer justify-center rounded bg-blue-500 text-white">
          <div
            className="flex flex-row items-center justify-center gap-1 py-2"
            onClick={onClick}
          >
            <PlusIcon />
            <div className="text-sm"> Create</div>
          </div>
        </button>
      </div>
    </div>
  );
}
