import AirTableIcon from "../Atoms/AirTableIcon";

export default function MainPage(){
    return(
        <div className="flex flex-row h-screen">
            <div id="sidePanel" className="bg-amber-400 w-[56px]">
                <div className="flex flex-col justify-between px-2 py-4 h-full border-r-[1px]">
                    <div className="flex flex-none flex-col items-center gap-2">
                        <AirTableIcon />
                    </div>
                    <div className="flex flex-auto flex-col justify-end items-center gap-1.5">
                        <AirTableIcon />
                    </div>
                </div>
            </div>
            <div id="mainPanel" className="flex-col bg-red-400 w-full flex">
                <div className="bg-amber-100 h-[57px]">
                    Panel1
                </div>
                <div className="bg-amber-200 h-[32px]">
                    Panel2
                </div>
                <div className="bg-amber-300 flex-1">
                    Panel3
                </div>
            </div>
            <div></div>
        </div>
    )
}