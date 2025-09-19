import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

import {
  HamburgerMenuIcon,
  Pencil1Icon,
  Cross2Icon,
} from "@radix-ui/react-icons";
import { Button } from "~/components/ui/button";

export default function DashboardDropDown() {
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
            // IsEditing(true);
          }}
        >
          <Pencil1Icon /> Edit
          {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-red-600"
          onClick={(e) => {
            e.stopPropagation();
            // deleteBase.mutate({ id: data.id });
          }}
        >
          <Cross2Icon className="text-red-600" /> Delete
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>;
}
