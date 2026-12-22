import type { SelectHTMLAttributes } from "react";
import { cn } from "./cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({ hasError, className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "w-full min-h-11 rounded-md border bg-white px-3 py-2 text-sm text-[#1E1714]",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#9E472A]",
        "disabled:bg-[#F1EBE1] disabled:text-[#5A4D46] disabled:cursor-not-allowed",
        hasError ? "border-[#9B2C2C]" : "border-[#B9AC9C] hover:border-[#8C7B69]",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
