import type { ButtonHTMLAttributes } from "react";
import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#9E472A] text-white hover:bg-[#7F361E] active:bg-[#6E2E19] border border-transparent",
  secondary:
    "bg-[#1E1714] text-[#FAF7F2] hover:bg-[#352A25] active:bg-[#2A211D] border border-transparent",
  outline:
    "bg-transparent text-[#1E1714] border border-[#B9AC9C] hover:bg-[#F1EBE1] hover:border-[#8C7B69]",
  ghost:
    "bg-transparent text-[#1E1714] border border-transparent hover:bg-[#F1EBE1]",
  danger:
    "bg-[#9B2C2C] text-white hover:bg-[#7D2222] border border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-sm gap-1.5",
  md: "min-h-11 px-4 py-2 text-sm gap-2",
  lg: "min-h-12 px-6 py-3 text-base gap-2",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center rounded-md font-medium transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E472A]",
    "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className
  );
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
