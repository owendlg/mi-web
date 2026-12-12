"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import styles from "./spotlight-link.module.css";

type SpotlightLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function SpotlightLink({ href, className = "", children }: SpotlightLinkProps) {
  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.995 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
    >
      <Link
        href={href}
        className={`${styles.link} ${className}`}
        onPointerMove={handlePointerMove}
      >
        <span className={styles.glow} aria-hidden="true" />
        <div className={styles.content}>{children}</div>
      </Link>
    </motion.div>
  );
}
