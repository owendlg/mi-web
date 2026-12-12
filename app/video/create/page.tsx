import { Clapperboard } from "lucide-react";

import { VideoPromptWorkbench } from "@/components/video/video-prompt-workbench";

import { ModulePage } from "@/components/layout/module-page";

export default function VideoCreatePage() {
  return (
    <ModulePage
      eyebrow="Producción / Generación"
      title="Crear video"
      description="Estudio de prompts, guiones y escenas para proveedores audiovisuales."
      icon={Clapperboard}
    >
      <VideoPromptWorkbench />
    </ModulePage>
  );
}
