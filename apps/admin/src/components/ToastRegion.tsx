"use client";

import { X } from "lucide-react";
import { cn } from "@jannyvee/ui";
import { useAdminUiStore } from "@/store/ui-store";

export function ToastRegion() {
  const toasts = useAdminUiStore((state) => state.toasts);
  const dismissToast = useAdminUiStore((state) => state.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-sm shadow-md",
            toast.tone === "success" &&
              "border-[#C6DFD1] bg-[#EAF3EE] text-[#24503A]",
            toast.tone === "error" &&
              "border-[#ECC5C5] bg-[#FBEAEA] text-[#842020]",
            toast.tone === "info" &&
              "border-[#DDD3C6] bg-white text-[#1E1714]"
          )}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded p-0.5 hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
