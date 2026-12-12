"use client";

import Link from "next/link";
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
    <Link
      href={href}
      className={`${styles.link} ${className}`}
      onPointerMove={handlePointerMove}
    >
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.content}>{children}</span>
    </Link>
  );
}
