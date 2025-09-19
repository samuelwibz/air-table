interface ViewBarButtonsProps {
  Icon: React.ComponentType<{ className?: string }>;
  label?: string;
  className?: string;
}

export default function ViewBarButtons({
  Icon,
  label,
  className,
}: ViewBarButtonsProps) {
  return (
    <div>
      <div
        className={`flex cursor-pointer flex-row items-center justify-between rounded px-2 py-1 select-none hover:bg-gray-100 ${className ?? ""}`}
      >
        <div className="flex flex-row items-center justify-start">
          <Icon className="size-4" />
          {label && <div className="ml-2 truncate text-sm">{label}</div>}
        </div>
      </div>
    </div>
  );
}
