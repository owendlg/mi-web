import { Clapperboard } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function VideoEditorPage() {
  return (
    <ModulePage
      eyebrow="Producción / Editor"
      title="Editor audiovisual"
      description="Visualización, timeline y preparación de proyectos sin exportaciones simuladas."
      icon={Clapperboard}
    >
      <div className="grid min-h-[520px] border border-white/8 bg-[#101012] grid-cols-[180px_minmax(0,1fr)_220px] max-md:grid-cols-1">
        <aside className="hidden border-r border-white/8 p-4 md:block">
          <p className="mono text-[9px] uppercase text-zinc-600">Recursos</p>
        </aside>
        <div className="border-b border-white/8 md:border-b-0 md:border-r">
          <div className="grid h-[340px] place-items-center text-sm text-zinc-600">Vista previa</div>
          <div className="h-36 border-t border-white/8 p-4">
            <p className="mono text-[9px] uppercase text-zinc-600">Timeline</p>
          </div>
        </div>
        <aside className="hidden p-4 md:block">
          <p className="mono text-[9px] uppercase text-zinc-600">Inspector</p>
        </aside>
      </div>
    </ModulePage>
  );
}
