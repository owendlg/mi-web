import { Clapperboard } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function VideoCreatePage() {
  return (
    <ModulePage
      eyebrow="Producción / Generación"
      title="Crear video"
      description="Estudio de prompts, guiones y escenas para proveedores audiovisuales."
      icon={Clapperboard}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        Sin proveedor de video configurado
      </div>
    </ModulePage>
  );
}
