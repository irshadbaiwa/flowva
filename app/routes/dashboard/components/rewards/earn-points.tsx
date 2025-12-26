import { DailyStreak } from "./daily-streak";
import { PointsBalance } from "./points-balance";

export const EarnPoints = () => {
  return (
    <div className="space-y-2">
      <div className="pl-3 border-l-4 border-l-primary">
        <h2 className="text-2xl font-semibold">Your Rewards Journey</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PointsBalance />
        <DailyStreak />
      </div>
    </div>
  );
};
