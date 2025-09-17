"use client";
import { HamburgerMenuIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Box, TextField } from "@radix-ui/themes";
import { signOut } from "next-auth/react";
import FullAirTableIcon from "~/atoms/FullAirTableIcon";

export default function DashboardHeader() {
  return (
    <div className="z-10 flex h-[56px] items-center bg-white shadow-sm">
      <nav className="flex w-full flex-row items-center justify-between pr-4 pl-2">
        <div className="flex flex-row items-center">
          <HamburgerMenuIcon className="h-[20px] w-[32px] pr-2 pl-1" />
          <div className="mr-1 p-3">
            <FullAirTableIcon />
          </div>
        </div>
        <Box width="340px" className="z-10 rounded-2xl shadow-sm">
          <TextField.Root placeholder="Search..." radius="full" size="2">
            <TextField.Slot>
              <MagnifyingGlassIcon height="16" width="16" />
            </TextField.Slot>
            {/* <TextField.Slot>ctrl k</TextField.Slot> */}
          </TextField.Root>
        </Box>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded bg-red-600 px-6 py-2 text-white hover:bg-red-700"
        >
          Sign Out
        </button>
        {/* <div> Icon Group 2</div> */}
      </nav>
    </div>
  );
}
