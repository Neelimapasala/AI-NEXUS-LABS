import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300 hover:border-electric/40 hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(45,140,255,0.35)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
