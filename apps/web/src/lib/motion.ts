import type { Transition, Variants } from "motion/react";

export const motionDurations = {
  instant: 0.12,
  fast: 0.18,
  normal: 0.32,
  slow: 0.48,
  page: 0.36,
} as const;

export const motionEasings = {
  standard: [0.22, 1, 0.36, 1] as const,
  enter: [0.16, 1, 0.3, 1] as const,
} as const;

export const motionSprings = {
  gentle: { type: "spring", stiffness: 320, damping: 30 } satisfies Transition,
  responsive: { type: "spring", stiffness: 420, damping: 28 } satisfies Transition,
} as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDurations.normal, ease: motionEasings.standard },
  },
  exit: { opacity: 0, y: 8, transition: { duration: motionDurations.fast } },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.03 },
  },
};

export const textWordVariants: Variants = {
  hidden: { opacity: 0, y: "0.35em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDurations.normal, ease: motionEasings.enter },
  },
};

export const interactionTransition: Transition = {
  duration: motionDurations.fast,
  ease: motionEasings.standard,
};
