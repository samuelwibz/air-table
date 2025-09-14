import AirTableIcon from "../Atoms/AirTableIcon";

export default function SidePanel() {
  return (
    <div
      id="sidePanel"
      className="box-content flex w-[56px] flex-none justify-between border-r border-stone-200 bg-white"
    >
      <div className="flex h-full flex-1 flex-col justify-between px-2 py-4">
        <div className="flex flex-none flex-col items-center gap-2">
          <AirTableIcon />
        </div>
        <div className="flex flex-auto flex-col items-center justify-end gap-1.5">
          {/* Icon for google profile here? */}
          <AirTableIcon />
        </div>
      </div>
    </div>
  );
}
