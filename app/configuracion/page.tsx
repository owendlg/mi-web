import { Settings } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function ConfiguracionPage() {
  return (
    <ModulePage
      eyebrow="Sistema / 09"
      title="Configuración"
      description="Credenciales, seguridad, proveedores y preferencias del núcleo."
      icon={Settings}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        Las credenciales se administrarán exclusivamente en el servidor
      </div>
    </ModulePage>
  );
}
