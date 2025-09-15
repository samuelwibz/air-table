import BaseHeader from "../organisms/BaseHeader";

export default function BaseMainPanel() {
  return (
    <div id="mainPanel" className="flex w-full flex-col">
      <BaseHeader />
      <div className="h-[32px] bg-amber-200">Panel2</div>
      <div className="flex-1 bg-amber-300">Panel3</div>
    </div>
  );
}
