import { Boxes } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function ModelosPage() {
  return (
    <ModulePage
      eyebrow="Proveedor / 06"
      title="Modelos"
      description="Catálogo de proveedores, cuotas, latencia y prioridades de enrutamiento."
      icon={Boxes}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        Sin proveedores configurados
      </div>
    </ModulePage>
  );
}
