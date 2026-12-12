import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Clapperboard,
  Database,
  Sparkles,
  Workflow,
} from "lucide-react";

import { SpatialHero } from "@/components/home/spatial-hero";
import { SpotlightLink } from "@/components/home/spotlight-link";
import { CortexShell } from "@/components/layout/cortex-shell";

const quickActions = [
  {
    href: "/chat",
    label: "Nueva conversación",
    detail: "Cortex AI",
    index: "01",
    icon: Bot,
    accent: true,
  },
  {
    href: "/video/create",
    label: "Crear video",
    detail: "Prompts y escenas",
    index: "02",
    icon: Clapperboard,
  },
  {
    href: "/skills",
    label: "Explorar Skills",
    detail: "Herramientas y capacidades",
    index: "03",
    icon: Sparkles,
  },
  {
    href: "/automatizaciones",
    label: "Automatizaciones",
    detail: "Diseña tus flujos",
    index: "04",
    icon: Workflow,
  },
];

const modules = [
  {
    href: "/cerebro",
    label: "Cerebro",
    description: "Visualiza ideas, nodos y conexiones en un lienzo.",
    icon: BrainCircuit,
    index: "SYS / 01",
  },
  {
    href: "/memoria",
    label: "Memoria",
    description: "Organiza conocimiento, notas y referencias.",
    icon: Database,
    index: "SYS / 02",
  },
  {
    href: "/modelos",
    label: "Modelos",
    description: "Explora el espacio de modelos de inteligencia.",
    icon: Bot,
    index: "SYS / 03",
  },
  {
    href: "/estudio",
    label: "Estudio",
    description: "Centraliza tus proyectos creativos y de producción.",
    icon: Clapperboard,
    index: "SYS / 04",
  },
];

export default function HomePage() {
  return (
    <CortexShell>
      <SpatialHero />

      <main className="mx-auto w-full max-w-[1500px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section aria-labelledby="quick-actions-title">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono mb-2 text-[10px] tracking-[0.22em] text-violet-300">
                WORKSPACE / 01
              </p>
              <h2 id="quick-actions-title" className="type-section-title text-xl sm:text-2xl">
                Empieza a crear
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                Accede directamente a las herramientas que impulsan tu flujo de trabajo.
              </p>
            </div>
            <span className="type-metadata hidden sm:block">QUICK ACCESS / CORTEX</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map(({ href, label, detail, index, icon: Icon, accent }) => (
              <SpotlightLink
                key={href}
                href={href}
                className="group min-h-[190px] p-5 sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-11 place-items-center border ${
                      accent
                        ? "border-violet-300/25 bg-violet-400/10 text-violet-200"
                        : "border-white/10 bg-white/[0.035] text-zinc-400"
                    }`}
                  >
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span className="mono text-[10px] tracking-wider text-zinc-600">{index}</span>
                </div>
                <div className="mt-auto pt-9">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-medium text-zinc-100">{label}</h3>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-zinc-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-200"
                    />
                  </div>
                  <p className="mono mt-2 text-[10px] tracking-wide text-zinc-500">{detail}</p>
                </div>
              </SpotlightLink>
            ))}
          </div>
        </section>

        <section aria-labelledby="modules-title" className="mt-16">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono mb-2 text-[10px] tracking-[0.22em] text-violet-300">
                SYSTEM / 02
              </p>
              <h2 id="modules-title" className="type-section-title text-xl sm:text-2xl">
                Un sistema. Cuatro espacios.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                Cada módulo tiene un propósito. Todos forman parte del mismo entorno.
              </p>
            </div>
            <span className="type-metadata hidden sm:block">CORE MODULES / 04</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map(({ href, label, description, icon: Icon, index }) => (
              <SpotlightLink
                key={href}
                href={href}
                className="group min-h-[168px] p-5"
              >
                <div className="flex items-center justify-between">
                  <Icon size={19} strokeWidth={1.6} className="text-zinc-400 transition-colors group-hover:text-violet-200" />
                  <span className="mono text-[9px] tracking-wider text-zinc-600">{index}</span>
                </div>
                <div className="mt-auto pt-8">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-medium text-zinc-100">{label}</h3>
                    <ArrowUpRight size={15} className="shrink-0 text-zinc-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-200" />
                  </div>
                  <p className="mt-2 text-xs leading-5 text-zinc-500">{description}</p>
                </div>
              </SpotlightLink>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[9px] tracking-[0.16em] text-zinc-600">
            CORTEX STUDIO <span className="text-zinc-800">/</span> CREATIVE INTELLIGENCE ENVIRONMENT
          </p>
          <p className="text-xs text-zinc-600">
            Un espacio para pensar, conectar y construir.
          </p>
        </div>
      </main>
    </CortexShell>
  );
}
