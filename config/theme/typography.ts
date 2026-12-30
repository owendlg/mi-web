/** Central font stacks and type scale for FarmaNova. */
export const typography = {
  fontFamily: {
    sans: 'var(--font-farmanova-sans), "Segoe UI", Arial, sans-serif',
    display: 'var(--font-farmanova-display), Georgia, serif',
    mono: 'var(--font-farmanova-mono), "SFMono-Regular", Consolas, monospace',
  },
  scale: {
    display: "clamp(2.5rem, 5vw, 4.5rem)",
    pageTitle: "clamp(1.75rem, 3vw, 2.5rem)",
    sectionTitle: "clamp(1.35rem, 2.5vw, 2rem)",
    body: "1rem",
    small: "0.875rem",
    metadata: "0.6875rem",
  },
} as const;
