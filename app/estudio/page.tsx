import { Clapperboard } from "lucide-react";

import { StudioWorkspace } from "@/components/studio/studio-workspace";
import { ModulePage } from "@/components/layout/module-page";

export default function EstudioPage() {
  return (
    <ModulePage
      eyebrow="Producción / 03"
      title="Estudio"
      description="Consola de trabajo para organizar proyectos web y producción audiovisual."
      icon={Clapperboard}
    >
      <StudioWorkspace />
    </ModulePage>
  );
}
