import "@xyflow/react/dist/style.css";
import { BrainCircuit } from "lucide-react";

import { CerebroCanvas } from "@/components/cerebro/cerebro-canvas";
import { ModulePage } from "@/components/layout/module-page";

export default function CerebroPage() {
  return (
    <ModulePage
      title="Mapa neuronal"
      description="Organiza bloques y conexiones en un lienzo visual. El diseño no ejecuta tareas."
      icon={BrainCircuit}
    >
      <CerebroCanvas />
    </ModulePage>
  );
}
