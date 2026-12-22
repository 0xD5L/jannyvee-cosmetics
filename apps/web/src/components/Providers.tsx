"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { BagDrawer } from "./BagDrawer";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <BagDrawer />
    </MotionConfig>
  );
}
