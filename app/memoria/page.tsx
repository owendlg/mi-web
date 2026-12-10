import { Database } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function MemoriaPage() {
  return (
    <ModulePage
      eyebrow="Conocimiento / 05"
      title="Memoria"
      description="Banco persistente de documentos y nodos temáticos sincronizados con Cortex."
      icon={Database}
    >
      <div className="border border-dashed border-white/10 px-6 py-16 text-center text-sm text-zinc-600">
        Sin bloques de memoria persistidos
      </div>
    </ModulePage>
  );
}
