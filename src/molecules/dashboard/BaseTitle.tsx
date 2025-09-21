import AirTableIcon from "~/atoms/AirTableIcon";

interface BaseTitleProps {
  title: string;
}

export default function BaseTitle({ title }: BaseTitleProps) {
  return (
    <div className="flex flex-row items-center gap-2 pl-4">
      <div className="flex h-[30px] w-[30px] items-center justify-center rounded border border-yellow-700 bg-yellow-700 align-middle">
        <AirTableIcon color="white" />
      </div>
      <div className="font-bold">{title}</div>
    </div>
  );
}
