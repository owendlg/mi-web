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
            <h1 className="type-page-title">{title}</h1>
            <p className="type-body mt-2">{description}</p>
            {eyebrow && <p className="type-metadata mt-3">{eyebrow}</p>}
          </div>
        </header>
        {children}
      </div>
    </CortexShell>
  );
}
