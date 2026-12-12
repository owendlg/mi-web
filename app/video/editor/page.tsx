import { Clapperboard } from "lucide-react";

import { VideoEditorWorkbench } from "@/components/video/video-editor-workbench";
import { ModulePage } from "@/components/layout/module-page";

export default function VideoEditorPage() {
  return (
    <ModulePage
      eyebrow="Producción / Editor"
      title="Editor audiovisual"
      description="Organiza clips, pistas y tiempos en una timeline local multipista."
      icon={Clapperboard}
    >
      <VideoEditorWorkbench />
    </ModulePage>
  );
}
