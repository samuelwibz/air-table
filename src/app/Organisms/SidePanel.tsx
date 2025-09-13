import AirTableIcon from "../Atoms/AirTableIcon";

export default function SidePanel(){
    return(
        <div id="sidePanel" className="bg-amber-400 w-[56px]">
            <div className="flex flex-col justify-between px-2 py-4 h-full border-r-[1px]">
                <div className="flex flex-none flex-col items-center gap-2">
                    <AirTableIcon />
                </div>
                <div className="flex flex-auto flex-col justify-end items-center gap-1.5">
                    {/* Icon for google profile here? */}
                    <AirTableIcon />
                </div>
            </div>
        </div>
    );
}