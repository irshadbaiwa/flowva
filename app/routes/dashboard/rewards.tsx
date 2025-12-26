import { useState } from "react";
import { cn } from "~/lib/utils";
import { EarnPoints } from "./components/rewards/earn-points";

export function meta() {
  return [
    { title: "Flowvahub" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Rewards() {
  const [currentTab, setCurrentTab] = useState<
    "earn-points" | "redeem-rewards"
  >("earn-points");

  return (
    <main className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 items-baseline justify-start">
        <button
          className={cn(
            "px-3 py-3 rounded-t-lg flex items-center justify-center text-sm border-b-2 hover:bg-primary/5",
            currentTab === "earn-points"
              ? "border-b-primary bg-primary/5 text-primary"
              : "border-b-transparent"
          )}
          onClick={() => setCurrentTab("earn-points")}
        >
          Earn Points
        </button>
        <button
          className={cn(
            "px-3 py-3 rounded-t-lg flex items-center justify-center text-sm border-b-2 hover:bg-primary/5",
            currentTab === "redeem-rewards"
              ? "border-b-primary bg-primary/5 text-primary"
              : "border-b-transparent"
          )}
          onClick={() => setCurrentTab("redeem-rewards")}
        >
          Redeem Rewards
        </button>
      </div>
      {/* Page */}
      {currentTab === "redeem-rewards" ? (
        <div>Redeem Rewarsd</div>
      ) : (
        <EarnPoints />
      )}
    </main>
  );
}
