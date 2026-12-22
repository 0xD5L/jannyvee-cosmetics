"use client";

import { AlertTriangle } from "lucide-react";

export function MockModeBanner({ mode }: { mode: "mock" | "firebase" }) {
  if (mode === "firebase") return null;

  return (
    <div
      role="status"
      className="flex items-start gap-2.5 border-b border-[#EDD5A6] bg-[#FDF3E1] px-4 py-2.5 text-xs text-[#6E4200] sm:px-6"
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p className="leading-relaxed">
        <strong>Mock data mode (browser localStorage):</strong> Separate
        deployments do not share localStorage. Changes made in this dashboard{" "}
        <strong>will NOT appear on the live customer website</strong>. Enable
        the Firebase adapter in Phase 2 for live syncing and real admin auth.
      </p>
    </div>
  );
}
