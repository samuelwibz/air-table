import { Flex, TabNav, Tabs } from "@radix-ui/themes";
import AirTableIcon from "../Atoms/AirTableIcon";

export default function Header() {
  return (
    <div className="flex h-[57px] flex-row items-center justify-between border-b border-stone-200 bg-white">
      <div className="flex flex-row items-center gap-2 pl-4">
        <div className="flex h-[30px] w-[30px] items-center justify-center rounded border border-yellow-700 bg-yellow-700 align-middle">
          <AirTableIcon />
        </div>
        <div className="font-bold">Prototype</div>
      </div>
      <Tabs.Root className="translate-y-2" defaultValue="data">
        <Tabs.List size="2" color="brown">
          <Tabs.Trigger value="data" className="space-y-2">
            Data
          </Tabs.Trigger>
          <Tabs.Trigger value="automations" className="space-y-2">
            Automations
          </Tabs.Trigger>
          <Tabs.Trigger value="interfaces" className="space-y-2">
            Interfaces
          </Tabs.Trigger>
          <Tabs.Trigger value="forms" className="space-y-2">
            Forms
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      <div>More things</div>
    </div>
  );
}
