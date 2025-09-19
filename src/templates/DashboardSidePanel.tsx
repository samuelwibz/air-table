"use client";

import CreateBaseButton from "~/molecules/CreateBaseButton";
import DashboardSideButton from "~/molecules/DashboardSideButton";
import { api } from "~/trpc/react";

import {
  HomeIcon,
  StarIcon,
  Share2Icon,
  PersonIcon,
} from "@radix-ui/react-icons";

export default function DashboardSidePanel() {
  const utils = api.useUtils();

  const createBase = api.base.createBase.useMutation({
    //   async onMutate({ text }) {
    //     await utils.base.getBasesByUser.cancel();
    //     const prevData = utils.base.getBasesByUser.getData();
    //     // Optimistic Update implementation
    //     utils.base.getBasesByUser.setData(undefined, (old) =>
    //       old ? [...old, text] : [text],
    //     );
    //     return { prevData };
    //   },
    //   onError(err, newBase, ctx) {
    //     utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
    //   },
    //   onSettled() {
    //     void utils.base.getBasesByUser.invalidate();
    //   },
    // });
    onSuccess: async () => {
      await utils.base.invalidate();
    },
  });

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
        <CreateBaseButton onCreate={(data) => createBase.mutate(data)} />
      </div>
    </div>
  );
}
