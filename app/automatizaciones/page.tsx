import { Workflow } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function AutomatizacionesPage() {
  return (
    <ModulePage
      eyebrow="Procesos / 08"
      title="Automatizaciones"
      description="Disparadores, pasos, dependencias y historial de ejecuciones."
      icon={Workflow}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        Sin automatizaciones creadas
      </div>
    </ModulePage>
  );
}
