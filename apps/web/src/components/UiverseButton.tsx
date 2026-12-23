// From Uiverse.io by cssbuttons-io - https://uiverse.io/cssbuttons-io/weak-firefox-5
// MIT License, Copyright (c) cssbuttons-io (cssbuttons.io)
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./UiverseButton.module.css";

export function UiverseButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${styles.button}${className ? ` ${className}` : ""}`}>
      <span className={styles.transition} aria-hidden="true" />
      <span className={styles.gradient} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </Link>
  );
}
