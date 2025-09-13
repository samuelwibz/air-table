export default function MainPanel(){
    return(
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
    );
}