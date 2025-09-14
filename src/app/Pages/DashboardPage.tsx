import { HamburgerMenuIcon, HomeIcon, PersonIcon, Share1Icon, Share2Icon, StarIcon } from "@radix-ui/react-icons";
import FullAirTableIcon from "../Atoms/FullAirTableIcon";
import AirtableLogo from "../../../public/Airtable_Logo.svg"

export default function DashboardPage(){
    return(
        <div className="flex flex-row h-screen">
            <div className="bg-gray-100 flex flex-col w-full">
                <header className="bg-white flex h-[56px] items-center z-10 shadow-sm">
                    <nav className="flex flex-row items-center justify-between w-full pl-2 pr-4">
                        <div className="flex flex-row items-center"> 
                            <HamburgerMenuIcon className="w-[32px] h-[20px] pl-1 pr-2"/>
                            <div className="mr-1 p-3">
                                <FullAirTableIcon />
                            </div>

                        </div>
                        <div className="border px-9 py-1"> Search Bar</div>
                        <div> Icon Group 2</div>

                    </nav>
                </header>
                <div className="bg-blue-300 flex flex-row flex-1">
                    <div className="bg-white flex flex-col w-[46px] items-center pt-5 gap-5 border-r border-stone-200">
                        <HomeIcon className="size-5"/>
                        <StarIcon className="size-5"/>
                        <Share2Icon className="size-5"/>
                        <PersonIcon className="size-5"/>
                    </div>
                    <div className="bg-amber-200 pt-8 px-12 flex flex-1 flex-col h-full">
                        <div className="text-3xl font-bold bg-amber-300 pb-6 flex">
                            Home
                        </div>
                        <div className="text-3xl font-bold bg-amber-400 flex flex-1">
                            Base Here
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}