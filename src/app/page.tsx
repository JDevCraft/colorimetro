"use client";

import { useColorSearch } from "@/hooks/useColorSearch";
import LeftPanel from "@/components/LeftPanel";
import RightPanel from "@/components/RightPanel";

export default function Home() {
  const {
    rgb,
    hex,
    results,
    activeTab,
    setActiveTab,
    updateChannel,
    updateHex,
    updateRGB,
  } = useColorSearch();

  return (
    <div className="grid min-h-screen" style={{ gridTemplateColumns: "360px 1fr" }}>
      <LeftPanel
        rgb={rgb}
        hex={hex}
        onRGBChange={updateChannel}
        onHexChange={updateHex}
        onSwatchSelect={updateRGB}
      />
      <RightPanel
        results={results}
        target={rgb}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}
