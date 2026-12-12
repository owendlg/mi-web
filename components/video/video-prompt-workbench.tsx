"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { Check, Clapperboard, Copy, Film, Plus, RotateCcw, Trash2 } from "lucide-react";

type Scene = { id: string; title: string; description: string; duration: string };
type Draft = { title: string; concept: string; format: string; style: string; audience: string; scenes: Scene[] };

const STORAGE_KEY = "cortex-studio:video-draft:v1";
const initialDraft: Draft = {
  title: "Nuevo proyecto audiovisual", concept: "", format: "16:9",
  style: "Cinematográfico", audience: "",
  scenes: [
    { id: "scene-1", title: "Apertura", description: "", duration: "5 s" },
    { id: "scene-2", title: "Desarrollo", description: "", duration: "8 s" },
    { id: "scene-3", title: "Cierre", description: "", duration: "5 s" },
  ],
};
const inputClass = "mt-2 w-full border border-white/10 bg-[#0b0b0d] px-3 py-3 text-sm text-zinc-200 outline-none transition-colors placeholder:text-zinc-700 focus:border-violet-500/50";
const labelClass = "mono text-[9px] uppercase tracking-[0.16em] text-zinc-500";

export function VideoPromptWorkbench() {
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (typeof parsed === "object" && parsed !== null && "scenes" in parsed && Array.isArray(parsed.scenes)) {
          const restoredDraft = { ...initialDraft, ...(parsed as Partial<Draft>) };
          startTransition(() => setDraft(restoredDraft));
        }
      }
    } catch {
      // Invalid local data must not prevent opening the workbench.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // The editor remains usable if browser storage is unavailable.
    }
  }, [draft, hydrated]);

  const prompt = useMemo(() => {
    const scenes = draft.scenes.map((scene, index) =>
      `${index + 1}. ${scene.title} (${scene.duration}): ${scene.description.trim() || "Definir acción, entorno y movimiento de cámara."}`,
    ).join("\n");
    return [
      `PROYECTO: ${draft.title.trim() || "Sin título"}`,
      `CONCEPTO: ${draft.concept.trim() || "Pendiente de definir"}`,
      `FORMATO: ${draft.format}`,
      `DIRECCIÓN VISUAL: ${draft.style}`,
      `AUDIENCIA: ${draft.audience.trim() || "General"}`,
      "", "SECUENCIA DE ESCENAS:", scenes, "",
      "INDICACIONES GENERALES: Mantener continuidad visual entre escenas, composición cuidada, iluminación coherente y movimientos de cámara intencionales. Evitar cambios bruscos de identidad, vestuario o entorno.",
    ].join("\n");
  }, [draft]);

  function updateDraft<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }
  function updateScene(id: string, key: keyof Omit<Scene, "id">, value: string) {
    setDraft((current) => ({ ...current, scenes: current.scenes.map((scene) => scene.id === id ? { ...scene, [key]: value } : scene) }));
  }
  function addScene() {
    if (draft.scenes.length >= 8) return;
    setDraft((current) => ({ ...current, scenes: [...current.scenes, { id: `scene-${Date.now().toString(36)}`, title: `Escena ${current.scenes.length + 1}`, description: "", duration: "5 s" }] }));
  }
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden border border-white/8 bg-[#101012]">
        <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-violet-400/10" />
        <div className="pointer-events-none absolute -right-8 -top-20 size-56 rounded-full border border-violet-400/10" />
        <div className="relative flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mono text-[9px] uppercase tracking-[0.2em] text-violet-400">Creative lab / Video 01</p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em] text-zinc-100 sm:text-3xl">De una idea a una secuencia.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">Construye el concepto, define el lenguaje visual y organiza cada escena antes de enviarla a tu herramienta de generación.</p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/8 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <span className="grid size-10 place-items-center border border-violet-400/20 bg-violet-400/[0.06] text-violet-300"><Clapperboard size={18} /></span>
            <div><p className={labelClass}>Estado del proyecto</p><p className="mt-1 text-sm text-zinc-300">{hydrated ? "Borrador local" : "Cargando borrador…"}</p></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 px-5 py-3 sm:px-7">
          <span className="mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">Guardado automático en este dispositivo</span>
          <span className="mono text-[9px] text-zinc-600">{String(draft.scenes.length).padStart(2, "0")} / 08 escenas</span>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)]">
        <div className="space-y-5">
          <section className="border border-white/8 bg-[#101012]">
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-4"><div><p className={labelClass}>01 / Brief creativo</p><h3 className="mt-1 text-sm font-medium text-zinc-200">Define la dirección</h3></div><Film size={17} className="text-zinc-600" /></div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="sm:col-span-2"><span className={labelClass}>Nombre del proyecto</span><input className={inputClass} value={draft.title} maxLength={80} onChange={(e) => updateDraft("title", e.target.value)} /></label>
              <label className="sm:col-span-2"><span className={labelClass}>Idea principal</span><textarea className={inputClass + " min-h-28 resize-y"} value={draft.concept} maxLength={1200} placeholder="Describe qué quieres contar, qué sucede y qué sensación debe transmitir…" onChange={(e) => updateDraft("concept", e.target.value)} /></label>
              <label><span className={labelClass}>Relación de aspecto</span><select className={inputClass} value={draft.format} onChange={(e) => updateDraft("format", e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option><option>4:5</option><option>21:9</option></select></label>
              <label><span className={labelClass}>Estilo visual</span><select className={inputClass} value={draft.style} onChange={(e) => updateDraft("style", e.target.value)}><option>Cinematográfico</option><option>Realismo documental</option><option>Comercial premium</option><option>Animación 3D</option><option>Anime</option><option>Minimalista</option><option>Experimental</option></select></label>
              <label className="sm:col-span-2"><span className={labelClass}>Audiencia / plataforma</span><input className={inputClass} value={draft.audience} maxLength={160} placeholder="Ej. Reels, TikTok, campaña de marca…" onChange={(e) => updateDraft("audience", e.target.value)} /></label>
            </div>
          </section>

          <section className="border border-white/8 bg-[#101012]">
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-4"><div><p className={labelClass}>02 / Storyboard</p><h3 className="mt-1 text-sm font-medium text-zinc-200">Construye las escenas</h3></div><button type="button" onClick={addScene} disabled={draft.scenes.length >= 8} className="cortex-button cortex-button--secondary min-h-9 px-3 text-xs disabled:opacity-40"><Plus size={14} /> Añadir escena</button></div>
            <div className="space-y-3 p-4 sm:p-5">
              {draft.scenes.map((scene, index) => (
                <article key={scene.id} className="border border-white/8 bg-[#0d0d0f] p-4">
                  <div className="mb-3 flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="mono grid size-7 place-items-center border border-violet-400/20 bg-violet-400/[0.06] text-[10px] text-violet-300">{String(index + 1).padStart(2, "0")}</span><span className="text-xs font-medium text-zinc-300">Escena</span></div><button type="button" aria-label={`Eliminar escena ${index + 1}`} disabled={draft.scenes.length <= 1} onClick={() => updateDraft("scenes", draft.scenes.filter((item) => item.id !== scene.id))} className="cortex-icon-button size-8 disabled:opacity-30"><Trash2 size={14} /></button></div>
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_100px]">
                    <label><span className={labelClass}>Título</span><input className={inputClass} value={scene.title} maxLength={60} onChange={(e) => updateScene(scene.id, "title", e.target.value)} /></label>
                    <label><span className={labelClass}>Duración</span><select className={inputClass} value={scene.duration} onChange={(e) => updateScene(scene.id, "duration", e.target.value)}><option>3 s</option><option>5 s</option><option>8 s</option><option>10 s</option><option>15 s</option></select></label>
                  </div>
                  <label className="mt-3 block"><span className={labelClass}>Acción, entorno y cámara</span><textarea className={inputClass + " min-h-20 resize-y"} value={scene.description} maxLength={600} placeholder="¿Qué vemos? ¿Qué hace el sujeto? ¿Cómo se mueve la cámara?" onChange={(e) => updateScene(scene.id, "description", e.target.value)} /></label>
                </article>
              ))}
              {draft.scenes.length >= 8 && <p className="text-xs text-zinc-600">Has alcanzado el máximo de 8 escenas para este borrador.</p>}
            </div>
          </section>
        </div>

        <aside className="h-fit border border-white/8 bg-[#101012] xl:sticky xl:top-24">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-4"><div><p className={labelClass}>03 / Prompt output</p><h3 className="mt-1 text-sm font-medium text-zinc-200">Brief listo para copiar</h3></div><span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.35)]" /></div>
          <div className="p-5">
            <div className="mb-4 grid grid-cols-3 gap-2">
              <div className="border border-white/8 bg-[#0b0b0d] p-3"><p className={labelClass}>Escenas</p><p className="mt-1 text-lg text-zinc-200">{draft.scenes.length}</p></div>
              <div className="border border-white/8 bg-[#0b0b0d] p-3"><p className={labelClass}>Formato</p><p className="mt-1 text-lg text-zinc-200">{draft.format}</p></div>
              <div className="border border-white/8 bg-[#0b0b0d] p-3"><p className={labelClass}>Duración</p><p className="mt-1 text-lg text-zinc-200">{draft.scenes.reduce((sum, scene) => sum + (Number.parseInt(scene.duration, 10) || 0), 0)}s</p></div>
            </div>
            <pre className="thin-scrollbar max-h-[520px] min-h-72 overflow-auto whitespace-pre-wrap break-words border border-white/8 bg-[#0b0b0d] p-4 font-mono text-[11px] leading-6 text-zinc-400">{prompt}</pre>
            <button type="button" onClick={copyPrompt} className="cortex-button cortex-button--primary mt-4 min-h-11 w-full">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Prompt copiado" : "Copiar prompt completo"}</button>
            <button type="button" onClick={() => setDraft(initialDraft)} className="cortex-button cortex-button--secondary mt-2 min-h-10 w-full"><RotateCcw size={14} /> Restablecer borrador</button>
            <p className="mt-4 text-[11px] leading-5 text-zinc-600">Este espacio prepara y guarda tu brief en el navegador. La generación de video requiere conectar un proveedor compatible; todavía no se envían solicitudes ni se generan archivos.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
