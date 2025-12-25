import { type ComponentProps } from "react";
import { OctagonAlert } from "lucide-react";
import { cn } from "~/lib/utils";

export const ErrorFeedback = ({
  message,
  className,
  ...props
}: ComponentProps<"div"> & { message: string }) => {
  return (
    <div
      className={cn(
        "bg-red-500/10 text-[#EF4444] border-red-500/20 border p-3 rounded-[6px] text-[12px] flex items-center gap-2",
        className
      )}
      {...props}
    >
      <OctagonAlert className="size-4" />
      <span>{message}</span>
    </div>
  );
};
