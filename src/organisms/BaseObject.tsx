import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

import { Button } from "~/components/ui/button";

import Link from "next/link";
import type { Base } from "@prisma/client";
import {
  Cross1Icon,
  Cross2Icon,
  HamburgerMenuIcon,
  Pencil1Icon,
} from "@radix-ui/react-icons";
import { useState } from "react";
import { api } from "~/trpc/react";

interface BaseObjectProps {
  data: Base;
}

export default function BaseObject({ data }: BaseObjectProps) {
  // const [isEditing, IsEditing] = useState(false);
  // const [name, setName] = useState(data.name);

  // const utils = api.useUtils();
  // const updateBase = api.base.updateBase.useMutation({
  //   onSuccess: () => {
  //     utils.base.invalidate(); // refresh caches
  //     IsEditing(false);
  //   },
  // });

  const utils = api.useUtils();
  const deleteBase = api.base.deleteBase.useMutation({
    onSuccess: async () => {
      await utils.base.invalidate();
    },
  });

  function handleSave() {
    console.log("This works!");
    // updateBase.mutate({ id: data.id, name });
  }

  return (
    <Link
      href={`/base/${data.id}`}
      className="relative flex cursor-pointer items-center gap-4 rounded-lg border border-stone-200 bg-white p-4 shadow-sm hover:shadow-md"
    >
      <div className="h-14 w-14 rounded-2xl bg-black"></div>
      <div>
        {/* <input
          className="border-b border-gray-400 font-semibold focus:outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") {
              setName(data.name);
              IsEditing(false);
            }
          }}
          autoFocus
        /> */}
        <div className="font-semibold">{data.name}</div>
        <div className="text-sm text-gray-500">
          {new Date(data.createdAt).toLocaleString()}
        </div>
      </div>
      <div className="absolute top-0 right-0 m-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <HamburgerMenuIcon className="size-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 p-2" align="start">
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Pencil1Icon /> Edit
                {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-red-600"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteBase.mutate({ id: data.id });
                }}
              >
                <Cross2Icon className="text-red-600" /> Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Link>
  );
}
