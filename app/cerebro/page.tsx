import { BrainCircuit } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function CerebroPage() {
  return (
    <ModulePage
      eyebrow="Cortex Brain / 04"
      title="Mapa neuronal"
      description="Lienzo de orquestación para modelos, Skills, herramientas y flujos."
      icon={BrainCircuit}
    >
      <div className="grid min-h-[520px] border border-white/8 bg-[#101012] md:grid-cols-[1fr_280px]">
        <div className="relative grid place-items-center overflow-hidden border-b border-white/8 md:border-b-0 md:border-r">
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:24px_24px]" />
          <p className="relative max-w-xs text-center text-sm leading-6 text-zinc-600">
            Lienzo sin inicializar. Los nodos se cargarán desde el motor de flujos.
          </p>
        </div>
        <aside className="p-4">
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Inspector</p>
          <div className="mt-4 border border-dashed border-white/10 p-4 text-xs text-zinc-600">
            Selecciona un nodo
          </div>
        </aside>
      </div>
    </ModulePage>
  );
}
