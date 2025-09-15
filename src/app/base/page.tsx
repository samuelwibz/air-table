import BaseMainPanel from "../../templates/BaseMainPanel";
import BaseSidePanel from "../../templates/BaseSidePanel";

export default function MainPage() {
  return (
    <div className="flex h-screen flex-row">
      <BaseSidePanel />
      <BaseMainPanel />
    </div>
  );
}
