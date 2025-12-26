import { Calendar, Zap } from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

export const DailyStreak = () => {
  const streakDays = 0;
  return (
    <div className="relative rounded-lg shadow hover:shadow-lg hover:-top-1 h-full flex flex-col transition-all overflow-hidden">
      <div className="p-4 relative border border-b-[#f3f4f6] bg-[#eef2ff]">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-700">
          <Calendar className="size-5 text-cyan-500" />
          <span>Daily Streak</span>
        </h3>
      </div>
      <div className="flex-1 p-4 py-8 space-y-6">
        <div className="flex justify-between">
          <span className="text-3xl font-extrabold text-primary">
            {streakDays} days
          </span>
        </div>
        <div className="space-y-3">
          <div className="flex flex-nowrap gap-2 items-center justify-center">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <div
                key={index}
                className={cn(
                  "shrink rounded-full p-2 px-3 flex items-center justify-center",
                  "bg-gray-200 ring-2 ring-offset-2 ring-transparent font-medium text-sm",
                  { "ring-primary ": new Date().getDay() === (index + 1) % 7 }
                )}
              >
                {day}
              </div>
            ))}
          </div>
          <p className="text-sm text-center">
            Check in daily to earn +5 points!
          </p>
          <Button size={"lg"} className="w-full">
            <Zap className="size-5" />
            Claim points
          </Button>
        </div>
      </div>
    </div>
  );
};
