import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  LabelHTMLAttributes,
} from "react";
import { cn } from "./cn";

export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-sm font-medium text-[#1E1714] mb-1.5", className)}
      {...props}
    />
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError, className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full min-h-11 rounded-md border bg-white px-3 py-2 text-sm text-[#1E1714] placeholder:text-[#786A62]",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#9E472A]",
        "disabled:bg-[#F1EBE1] disabled:text-[#5A4D46] disabled:cursor-not-allowed",
        hasError ? "border-[#9B2C2C]" : "border-[#B9AC9C] hover:border-[#8C7B69]",
        className
      )}
      {...props}
    />
  );
}

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({ hasError, className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "w-full min-h-24 rounded-md border bg-white px-3 py-2 text-sm text-[#1E1714] placeholder:text-[#786A62]",
        "transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#9E472A]",
        "disabled:bg-[#F1EBE1] disabled:text-[#5A4D46] disabled:cursor-not-allowed",
        hasError ? "border-[#9B2C2C]" : "border-[#B9AC9C] hover:border-[#8C7B69]",
        className
      )}
      {...props}
    />
  );
}
