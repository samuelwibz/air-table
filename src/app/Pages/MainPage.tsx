import MainPanel from "../Organisms/MainPanel";
import SidePanel from "../Organisms/SidePanel";

export default function MainPage(){
    return(
        <div className="flex flex-row h-screen">
            <SidePanel />
            <MainPanel />
        </div>
    );
}