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
      <div className="grid gap-3 sm:grid-cols-2">
        <a href="/modelos" className="group border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-violet-400/30 hover:bg-violet-500/[0.04]">
          <p className="text-sm font-medium text-zinc-100">Proveedores y modelos</p>
          <p className="mt-2 text-xs leading-5 text-zinc-500">Consulta el catálogo de modelos y la configuración disponible.</p>
          <span className="mt-4 inline-block text-xs text-violet-300">Abrir modelos ↗</span>
        </a>
        <div className="border border-white/10 bg-white/[0.02] p-5">
          <p className="text-sm font-medium text-zinc-100">Seguridad de credenciales</p>
          <p className="mt-2 text-xs leading-5 text-zinc-500">Las claves de proveedores se administrarán exclusivamente en el servidor.</p>
        </div>
      </div>
    </ModulePage>
  );
}
