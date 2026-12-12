import Link from "next/link";

import { NeuralCore } from "@/components/home/neural-core";

export function SpatialHero() {
  return (
    <section className="spatial-hero relative isolate overflow-hidden border-b border-white/8">
      <div className="spatial-hero__stage">
        <div className="spatial-hero__content">
          <div className="spatial-hero__copy">
            <p className="mono mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-violet-300">
              <span className="h-px w-8 bg-violet-300/70" /> AI CREATIVE OPERATING SYSTEM
            </p>
            <h1 className="max-w-[700px] text-balance text-[clamp(3.5rem,8vw,7.8rem)] font-semibold leading-[0.86] tracking-[-0.04em] text-zinc-50">
              CORTEX<span className="mt-2 block text-violet-300">STUDIO<span className="text-zinc-600">.</span></span>
            </h1>
            <p className="mt-8 max-w-[440px] text-pretty text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              Todas tus herramientas de inteligencia. Un espacio para crear sin límites.
            </p>
            <p className="mt-3 max-w-[420px] text-sm leading-6 text-zinc-500">
              Explora modelos, conversa con IA, produce contenido y conecta tus flujos de trabajo desde un solo entorno.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/cerebro" className="cortex-button cortex-button--primary min-h-12 px-5">Explorar Cortex <span aria-hidden="true">↗</span></Link>
              <Link href="/chat" className="cortex-button cortex-button--secondary min-h-12 px-5">Iniciar conversación</Link>
            </div>
            <div className="spatial-hero__metrics mono">
              <div><strong>01</strong><span>UNIFIED WORKSPACE</span></div>
              <div><strong>AI</strong><span>CREATIVE ENGINE</span></div>
              <div><strong>∞</strong><span>IDEAS TO BUILD</span></div>
            </div>
          </div>
        </div>
        <NeuralCore />
      </div>
    </section>
  );
}
