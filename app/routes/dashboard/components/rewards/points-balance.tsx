import { Award } from "lucide-react";
import { Progress } from "~/components/ui/progress";

export const PointsBalance = () => {
  const points = 10;
  return (
    <div className="relative rounded-lg shadow hover:shadow-lg hover:-top-1 h-full flex flex-col transition-all overflow-hidden">
      <div className="p-4 relative border border-b-[#f3f4f6] bg-[#eef2ff]">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-700">
          <Award className="size-5 text-primary" />
          <span>Points Balance</span>
        </h3>
      </div>
      <div className="flex-1 p-4 py-8 space-y-6">
        <div className="flex justify-between">
          <span className="text-3xl font-extrabold text-primary">{points}</span>
          <img
            src="/coin.jpg"
            className="size-9 rounded-full overflow-hidden mr-8"
          />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <p>
              Progress to <span className="font-medium">$5 Gift Card</span>
            </p>
            <p className="font-medium">{points}/5000</p>
          </div>
          <Progress value={(0 / 5000) * 100} className="w-full bg-gray-200" />
          <p className="text-xs">
            🚀 Just getting started — keep earning points!
          </p>
        </div>
      </div>
    </div>
  );
};
