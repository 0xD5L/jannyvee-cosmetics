"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { motionDurations } from "@/lib/motion";
import { BagDrawer } from "./BagDrawer";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: motionDurations.normal }}>
      {children}
      <BagDrawer />
    </MotionConfig>
  );
}
