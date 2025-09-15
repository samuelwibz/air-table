import { ChevronRightIcon, PlusIcon } from "@radix-ui/react-icons";

interface DashboardSideButtonProps {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  arrow?: boolean;
  plus?: boolean;
  className?: string;
}

export default function DashboardSideButton({
  Icon,
  label,
  arrow = false,
  plus = false,
  className,
}: DashboardSideButtonProps) {
  return (
    <div>
      <div
        className={`flex cursor-pointer flex-row items-center justify-between rounded px-4 select-none hover:bg-gray-100 ${className ?? ""}`}
      >
        <div className="flex flex-row items-center justify-start">
          <Icon className="size-5" />
          <div className="py-2 pl-2">{label}</div>
        </div>
        <div className="flex flex-row gap-2">
          {plus ? <PlusIcon /> : null}
          {arrow ? <ChevronRightIcon /> : null}
        </div>
      </div>
    </div>
  );
}
