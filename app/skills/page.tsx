import { Sparkles } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function SkillsPage() {
  return (
    <ModulePage
      eyebrow="Catálogo / 07"
      title="Skills"
      description="Descubrimiento y administración de instrucciones reales almacenadas en el repositorio."
      icon={Sparkles}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        El catálogo se completará desde el directorio `.claude/skills/`
      </div>
    </ModulePage>
  );
}
