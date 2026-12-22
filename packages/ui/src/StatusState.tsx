import type { ReactNode } from "react";
import { Button } from "./Button";
import { cn } from "./cn";

export function LoadingState({
  label = "Loading…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-[#DDD3C6] bg-[#FFFFFF] px-6 py-12 text-center",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="mb-3 h-6 w-6 animate-spin rounded-full border-2 border-[#DDD3C6] border-t-[#9E472A]"
      />
      <p className="text-sm text-[#5A4D46]">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-[#B9AC9C] bg-[#FAF7F2] px-6 py-12 text-center",
        className
      )}
    >
      <p className="text-base font-semibold text-[#1E1714]">{title}</p>
      {description ? (
        <p className="mt-1.5 max-w-md text-sm text-[#5A4D46]">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  className,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-[#ECC5C5] bg-[#FBEAEA] px-6 py-10 text-center",
        className
      )}
    >
      <p className="text-base font-semibold text-[#842020]">{title}</p>
      <p className="mt-1.5 max-w-md text-sm text-[#6B2121]">{message}</p>
      {onRetry ? (
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
