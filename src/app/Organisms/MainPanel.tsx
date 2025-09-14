import Header from "../Molecules/Header";

export default function MainPanel() {
  return (
    <div id="mainPanel" className="flex w-full flex-col">
      <Header />
      <div className="h-[32px] bg-amber-200">Panel2</div>
      <div className="flex-1 bg-amber-300">Panel3</div>
    </div>
  );
}
