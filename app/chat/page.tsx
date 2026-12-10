import { Bot } from "lucide-react";

import { ModulePage } from "@/components/layout/module-page";

export default function ChatPage() {
  return (
    <ModulePage
      eyebrow="Cortex AI / 02"
      title="Conversaciones"
      description="Interfaz principal de conversación con enrutamiento entre proveedores configurados."
      icon={Bot}
    >
      <div className="grid min-h-[calc(100dvh-248px)] border border-white/8 bg-[#101012] lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="hidden border-r border-white/8 p-4 lg:block">
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Historial</p>
          <div className="mt-4 border border-dashed border-white/10 px-3 py-5 text-xs text-zinc-600">
            Sin conversaciones guardadas
          </div>
        </aside>
        <div className="flex flex-col">
          <div className="flex min-h-24 items-center gap-3 border-b border-white/8 px-5">
            <span className="grid size-9 place-items-center border border-white/8 text-zinc-500">
              <Bot size={16} />
            </span>
            <div>
              <p className="text-sm text-zinc-300">Sin modelo activo</p>
              <p className="mono mt-1 text-[9px] uppercase text-zinc-600">Configura un proveedor</p>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center px-6 text-center">
            <p className="max-w-sm text-sm leading-6 text-zinc-600">
              El núcleo estará listo para mensajes cuando exista una credencial válida en el servidor.
            </p>
          </div>
          <div className="border-t border-white/8 p-3">
            <div className="h-16 border border-white/8 bg-[#0d0d0f] px-4 py-3 text-sm text-zinc-700">
              Selecciona un proveedor para comenzar
            </div>
          </div>
        </div>
      </div>
    </ModulePage>
  );
}
