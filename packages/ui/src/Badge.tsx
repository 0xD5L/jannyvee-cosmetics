import type { HTMLAttributes } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-[#F1EBE1] text-[#3E342E] border-[#DDD3C6]",
  accent: "bg-[#F7EAE4] text-[#7F361E] border-[#E7C6B9]",
  success: "bg-[#EAF3EE] text-[#24503A] border-[#C6DFD1]",
  warning: "bg-[#FDF3E1] text-[#7A4900] border-[#EDD5A6]",
  danger: "bg-[#FBEAEA] text-[#842020] border-[#ECC5C5]",
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}
