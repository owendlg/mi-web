import Link from "next/link";
import { BrainCircuit, Database } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

const spaces = [
  {
    href: "/cerebro",
    title: "Cerebro",
    description: "Conecta ideas, conceptos y procesos en un lienzo visual.",
    icon: BrainCircuit,
    index: "01",
  },
  {
    href: "/memoria",
    title: "Memoria",
    description: "Guarda, organiza y encuentra notas y referencias.",
    icon: Database,
    index: "02",
  },
];

export default function KnowledgePage() {
  return (
    <ModulePage
      eyebrow="Intelligence / Knowledge"
      title="Knowledge"
      description="Tu espacio de conocimiento: relaciones visuales y memoria organizada."
      icon={BrainCircuit}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {spaces.map(({ href, title, description, icon: Icon, index }) => (
          <Link
            key={href}
            href={href}
            className="group flex min-h-52 flex-col border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-violet-400/35 hover:bg-violet-500/[0.045]"
          >
            <div className="flex items-center justify-between">
              <Icon size={21} className="text-violet-300" strokeWidth={1.6} />
              <span className="mono text-[10px] tracking-widest text-zinc-600">{index}</span>
            </div>
            <div className="mt-auto pt-12">
              <h2 className="text-base font-medium text-zinc-100">{title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">{description}</p>
              <span className="mt-5 inline-block text-xs text-violet-300 transition-transform group-hover:translate-x-1">Abrir espacio ↗</span>
            </div>
          </Link>
        ))}
      </div>
    </ModulePage>
  );
}
