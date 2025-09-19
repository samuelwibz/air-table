import {
  Share1Icon,
  HamburgerMenuIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import ViewBarButtons from "~/molecules/base/ViewBarButtons";

export default function ViewBar() {
  return (
    <div
      id="viewBar"
      className="box-content flex h-[48px] flex-row items-center gap-1 border-b"
    >
      <div className="flex flex-auto">
        <div className="ml-4 flex flex-row items-center">
          <HamburgerMenuIcon className="mr-2" />
          <div className="px-2">Grid view</div>
        </div>
      </div>
      <div className="flex flex-auto items-center justify-end">
        <ViewBarButtons Icon={Share1Icon} label="Share and Sync" />
        <ViewBarButtons Icon={MagnifyingGlassIcon} className="mr-4" />
      </div>
    </div>
  );
}
