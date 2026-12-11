import { Clapperboard } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function EstudioPage() {
  return (
    <ModulePage
      eyebrow="Producción / 03"
      title="Estudio"
      description="Consola conectada al cerebro activo para páginas web y producción vertical."
      icon={Clapperboard}
    >
      <div className="grid min-h-[520px] border border-white/8 bg-[#101012] md:grid-cols-2">
        <a href="/video/create" className="press-feedback border-b border-white/8 p-6 transition-colors hover:bg-white/[0.02] md:border-b-0 md:border-r">
          <p className="text-sm font-medium text-zinc-300">Creación de video</p>
          <p className="mt-2 text-sm text-zinc-600">Prompts, guiones y secuencia de escenas.</p>
        </a>
        <a href="/video/editor" className="press-feedback p-6 transition-colors hover:bg-white/[0.02]">
          <p className="text-sm font-medium text-zinc-300">Editor audiovisual</p>
          <p className="mt-2 text-sm text-zinc-600">Timeline, clips, pistas y subtítulos.</p>
        </a>
      </div>
    </ModulePage>
  );
}
