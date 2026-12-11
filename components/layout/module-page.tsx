import type { LucideIcon } from "lucide-react";

import { CortexShell } from "@/components/layout/cortex-shell";

export function ModulePage({
  eyebrow,
  title,
  description,
  icon: Icon,
  children,
}: Readonly<{
  eyebrow?: string;
  title: string;
  description: string;
  icon: LucideIcon;
  children?: React.ReactNode;
}>) {
  return (
    <CortexShell>
      <div className="mx-auto max-w-[1500px] px-4 py-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex items-start gap-4 border-b border-white/8 pb-6">
          <span className="grid size-10 shrink-0 place-items-center border border-white/8 bg-white/[0.025] text-zinc-400">
            <Icon size={18} strokeWidth={1.7} />
          </span>
          <div>
            {eyebrow && (
              <p className="mono text-[9px] uppercase tracking-[0.18em] text-amber-400">{eyebrow}</p>
            )}
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">{description}</p>
          </div>
        </header>
        {children}
      </div>
    </CortexShell>
  );
}
