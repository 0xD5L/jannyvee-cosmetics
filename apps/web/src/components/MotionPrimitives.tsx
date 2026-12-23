"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, type HTMLMotionProps } from "motion/react";
import {
  interactionTransition,
  motionDurations,
  motionEasings,
  revealVariants,
  staggerVariants,
  textWordVariants,
} from "@/lib/motion";

export function AnimatedText({
  children,
  as = "span",
  split = "word",
  className,
}: {
  children: string;
  as?: "span" | "div";
  split?: "word" | "line" | "character";
  className?: string;
}) {
  const Tag = as === "div" ? motion.div : motion.span;
  const parts = split === "character" ? Array.from(children) : children.split(/(\s+)/);

  return (
    <Tag className={className} initial={false} animate="visible" aria-label={children}>
      <span aria-hidden="true" className="inline-flex flex-wrap">
        {parts.map((part, index) =>
          split === "character" || part.trim() ? (
            <motion.span
              key={`${part}-${index}`}
              className="inline-block"
              variants={textWordVariants}
              transition={{ delay: Math.min(index * 0.025, motionDurations.normal) }}
            >
              {part}
            </motion.span>
          ) : (
            <span key={`space-${index}`} className="whitespace-pre">
              {part}
            </span>
          ),
        )}
      </span>
    </Tag>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export const FadeRise = Reveal;

export function Stagger({
  children,
  className,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.08 }}
    >
      {children}
    </motion.div>
  );
}

export function Hover({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={interactionTransition}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: motionDurations.fast, ease: motionEasings.standard }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hasEntered = useRef(false);

  useEffect(() => {
    hasEntered.current = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={hasEntered.current ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionDurations.page, ease: motionEasings.standard }}
    >
      {children}
    </motion.div>
  );
}
