import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Clapperboard,
  Database,
  Plus,
  Sparkles,
  Workflow,
} from "lucide-react";

import { CortexShell } from "@/components/layout/cortex-shell";

const quickActions = [
  { href: "/chat", label: "Nueva conversación", detail: "Cortex AI", icon: Bot, accent: true },
  { href: "/video/create", label: "Generar video", detail: "Prompts y escenas", icon: Clapperboard },
  { href: "/skills", label: "Abrir Skills", detail: "Catálogo local", icon: Sparkles },
  { href: "/automatizaciones", label: "Nueva automatización", detail: "Flujos modulares", icon: Workflow },
];

const modules = [
  { href: "/cerebro", label: "Cerebro", value: "0 nodos", icon: BrainCircuit },
  { href: "/memoria", label: "Memoria", value: "0 bloques", icon: Database },
  { href: "/modelos", label: "Modelos", value: "0 conectados", icon: Bot },
  { href: "/estudio", label: "Estudio", value: "Sin proyectos", icon: Clapperboard },
];

export default function HomePage() {
  return (
    <CortexShell>
      <div className="mx-auto max-w-[1500px] px-4 py-6 lg:px-8 lg:py-8">
        <section className="border-b border-white/8 pb-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="type-display">Cortex Studio</h1>
              <p className="type-body mt-3 max-w-xl">
                Orquestación local de modelos, memoria y producción audiovisual.
              </p>
              <p className="type-metadata mt-3">Centro de operaciones</p>
            </div>
            <Link
              href="/chat"
              className="cortex-button cortex-button--primary"
            >
              <Plus size={16} />
              Abrir Cortex AI
            </Link>
          </div>
        </section>

        <section className="grid gap-px overflow-hidden border border-white/8 bg-white/8 md:grid-cols-2 xl:grid-cols-4">
          {quickActions.map(({ href, label, detail, icon: Icon, accent }) => (
            <Link
              key={href}
              href={href}
              className="press-feedback quick-action-card group flex min-h-28 items-end justify-between bg-[#101012] p-5 transition-colors hover:bg-[#151517]"
            >
              <div>
                <Icon size={18} className={accent ? "text-amber-400" : "text-zinc-500"} />
                <p className="mt-5 text-sm font-medium text-zinc-200">{label}</p>
                <p className="mono mt-1 text-[10px] text-zinc-600">{detail}</p>
              </div>
              <ArrowUpRight
                size={16}
                className="quick-action-arrow text-zinc-700 group-hover:text-zinc-400"
              />
            </Link>
          ))}
        </section>

        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="type-section-title">Estado del sistema</h2>
            <span className="type-metadata">Núcleo / fase 1</span>
          </div>
          <div className="grid gap-px overflow-hidden border border-white/8 bg-white/8 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map(({ href, label, value, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="press-feedback flex h-24 items-center gap-4 bg-[#101012] px-5 transition-colors hover:bg-[#151517]"
              >
                <Icon size={18} className="text-zinc-500" />
                <div>
                  <p className="text-sm text-zinc-300">{label}</p>
                  <p className="mono mt-1 text-[10px] text-zinc-600">{value}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </CortexShell>
  );
}
