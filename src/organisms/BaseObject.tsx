import Link from "next/link";

import { useState } from "react";
import { api } from "~/trpc/react";
import type { Base } from "@prisma/client";
import {
  Cross2Icon,
  HamburgerMenuIcon,
  Pencil1Icon,
} from "@radix-ui/react-icons";

import { Button } from "~/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Input } from "~/components/ui/input";
import { useRouter } from "next/navigation";
import { fa } from "@faker-js/faker";

interface BaseObjectProps {
  data: Base;
}

export default function BaseObject({ data }: BaseObjectProps) {
  const router = useRouter();

  const [isEditing, IsEditing] = useState(false);
  const [name, setName] = useState(data.name);

  const utils = api.useUtils();

  const deleteBase = api.base.deleteBase.useMutation({
    async onMutate({ id }) {
      await utils.base.getBasesByUser.cancel();
      const prevData = utils.base.getBasesByUser.getData();
      // Optimistic Update implementation
      utils.base.getBasesByUser.setData(undefined, (old) =>
        old ? old.filter((base) => base.id !== id) : [],
      );
      return { prevData };
    },
    onError(err, newBase, ctx) {
      utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
    },
    onSettled() {
      void utils.base.getBasesByUser.invalidate();
    },
  });

  const updateBase = api.base.updateBase.useMutation({
    async onMutate(newBase) {
      await utils.base.getBasesByUser.cancel();
      const prevData = utils.base.getBasesByUser.getData();
      // Optimistic Update implementation
      utils.base.getBasesByUser.setData(undefined, (old) =>
        old
          ? old.map((base) =>
              base.id === newBase.id ? { ...base, name: newBase.text } : base,
            )
          : [],
      );
      return { prevData };
    },
    onError(err, newBase, ctx) {
      // If the mutation fails, use the context-value from onMutate
      utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
    },
    onSettled() {
      // Sync with server once mutation has settled
      void utils.base.getBasesByUser.invalidate();
    },
  });

  function save() {
    updateBase.mutate({ id: data.id, text: name });
    IsEditing(false);
  }

  return (
    <div
      onClick={() => !isEditing && router.push(`/base/${data.id}`)}
      className="relative flex cursor-pointer items-center gap-4 rounded-lg border border-stone-200 bg-white p-4 shadow-sm hover:shadow-md"
    >
      <div className="h-14 w-14 rounded-2xl bg-black"></div>
      <div>
        {isEditing ? (
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                save();
              }
              if (e.key === "Escape") {
                setName(data.name);
                IsEditing(false);
              }
            }}
            autoFocus
            onBlur={save}
          />
        ) : (
          <div className="font-semibold">{data.name}</div>
        )}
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
                  IsEditing(true);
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
    </div>
  );
}
