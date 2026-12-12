import Link from "next/link";
import { Clapperboard, Video } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

const tools = [
  {
    href: "/video/create",
    title: "Generación",
    description: "Construye briefs, prompts y storyboards para tus ideas audiovisuales.",
    icon: Video,
    index: "01",
  },
  {
    href: "/video/editor",
    title: "Editor multipista",
    description: "Organiza clips, pistas y secuencias en una línea de tiempo.",
    icon: Clapperboard,
    index: "02",
  },
];

export default function VideoStudioPage() {
  return (
    <ModulePage
      eyebrow="Workspace / Video"
      title="Video Studio"
      description="Un espacio para planificar y editar tus proyectos audiovisuales."
      icon={Clapperboard}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {tools.map(({ href, title, description, icon: Icon, index }) => (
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
              <span className="mt-5 inline-block text-xs text-violet-300 transition-transform group-hover:translate-x-1">Abrir herramienta ↗</span>
            </div>
          </Link>
        ))}
      </div>
    </ModulePage>
  );
}
