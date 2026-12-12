import { Database } from "lucide-react";

import { MemoryWorkspace } from "@/components/memoria/memory-workspace";
import { ModulePage } from "@/components/layout/module-page";

export default function MemoriaPage() {
  return (
    <ModulePage
      eyebrow="Conocimiento / 05"
      title="Memoria"
      description="Banco local de conocimiento con notas temáticas, búsqueda y clasificación."
      icon={Database}
    >
      <MemoryWorkspace />
    </ModulePage>
  );
}
