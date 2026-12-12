"use client";

import {
  AudioLines,
  Clapperboard,
  Clock3,
  Film,
  Layers3,
  Plus,
  Scissors,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { startTransition, useEffect, useMemo, useRef, useState } from "react";

type TrackKind = "video" | "audio";

type TimelineClip = {
  id: string;
  track: TrackKind;
  title: string;
  start: number;
  duration: number;
  tone: "violet" | "blue" | "violet" | "green";
};

const STORAGE_KEY = "cortex-video-editor-v1";
const PIXELS_PER_SECOND = 28;
const INITIAL_CLIPS: TimelineClip[] = [
  { id: "clip-01", track: "video", title: "Apertura · plano general", start: 0, duration: 5, tone: "violet" },
  { id: "clip-02", track: "video", title: "Detalle · producto", start: 5.5, duration: 7, tone: "blue" },
  { id: "clip-03", track: "video", title: "Cierre · movimiento", start: 13, duration: 5, tone: "violet" },
  { id: "clip-04", track: "audio", title: "Base atmosférica", start: 0, duration: 18, tone: "green" },
];

const toneClasses: Record<TimelineClip["tone"], string> = {
  violet: "border-violet-400/35 bg-violet-400/15 text-violet-200",
  blue: "border-sky-400/35 bg-sky-400/15 text-sky-200",
  violet: "border-violet-400/35 bg-violet-400/15 text-violet-200",
  green: "border-emerald-400/35 bg-emerald-400/15 text-emerald-200",
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 24);
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export function VideoEditorWorkbench() {
  const [clips, setClips] = useState<TimelineClip[]>(INITIAL_CLIPS);
  const [selectedId, setSelectedId] = useState("clip-02");
  const [activeTrack, setActiveTrack] = useState<TrackKind>("video");
  const [mutedTracks, setMutedTracks] = useState<TrackKind[]>([]);
  const [playhead, setPlayhead] = useState(6);
  const [isHydrated, setIsHydrated] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as TimelineClip[];
        if (Array.isArray(parsed)) {
          startTransition(() => {
            setClips(parsed);
            if (parsed.length > 0) setSelectedId(parsed[0].id);
            hydrated.current = true;
            setIsHydrated(true);
          });
        } else {
          hydrated.current = true;
          startTransition(() => setIsHydrated(true));
        }
      } else {
        hydrated.current = true;
        startTransition(() => setIsHydrated(true));
      }
    } catch {
      // If local storage is unavailable, the editor remains usable in memory.
      hydrated.current = true;
      startTransition(() => setIsHydrated(true));
    }
  }, []);

  useEffect(() => {
    if (!isHydrated || !hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clips));
    } catch {
      // Storage can be unavailable in private or restricted browsing modes.
    }
  }, [clips, isHydrated]);

  const selectedClip = clips.find((clip) => clip.id === selectedId) ?? null;
  const projectDuration = useMemo(
    () => Math.max(20, ...clips.map((clip) => clip.start + clip.duration)),
    [clips],
  );
  const rulerMarks = Math.ceil(projectDuration / 5);

  function updateSelected(patch: Partial<TimelineClip>) {
    setClips((current) =>
      current.map((clip) => (clip.id === selectedId ? { ...clip, ...patch } : clip)),
    );
  }

  function addClip(track: TrackKind) {
    const count = clips.filter((clip) => clip.track === track).length + 1;
    const id = `clip-${Date.now()}`;
    const next: TimelineClip = {
      id,
      track,
      title: track === "video" ? `Nuevo plano ${count}` : `Nueva pista de audio ${count}`,
      start: projectDuration,
      duration: 4,
      tone: track === "video" ? "violet" : "green",
    };
    setClips((current) => [...current, next]);
    setSelectedId(id);
    setActiveTrack(track);
  }

  function toggleMute(track: TrackKind) {
    setMutedTracks((current) =>
      current.includes(track) ? current.filter((item) => item !== track) : [...current, track],
    );
  }

  function removeSelected() {
    if (!selectedClip) return;
    const remaining = clips.filter((clip) => clip.id !== selectedId);
    setClips(remaining);
    setSelectedId(remaining[0]?.id ?? "");
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/8 bg-[#101012] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center border border-violet-400/20 bg-violet-400/10 text-violet-300">
            <Film size={17} />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-100">Proyecto sin título</p>
            <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Workspace local · 24 FPS</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] text-zinc-500">{"GUARDADO LOCAL"}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <button className="cortex-button cortex-button--secondary" onClick={() => addClip(activeTrack)} type="button">
            <Plus size={14} /> Añadir clip
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_270px]">
        <div className="min-w-0 space-y-4">
          <div className="relative grid min-h-[310px] place-items-center overflow-hidden border border-white/8 bg-[radial-gradient(ellipse_at_50%_45%,#202027_0%,#101012_58%,#0b0b0d_100%)]">
            <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
              <div className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-violet-300/20 bg-violet-300/[0.06] text-violet-200 shadow-[0_0_70px_rgba(139,92,246,0.08)]">
                <Clapperboard size={25} strokeWidth={1.2} />
              </div>
              <p className="mono text-[9px] uppercase tracking-[0.24em] text-violet-300/70">Monitor de composición</p>
              <h2 className="mt-2 text-lg font-medium tracking-tight text-zinc-200">Vista de montaje</h2>
              <p className="mt-2 max-w-sm text-xs leading-6 text-zinc-500">
                La previsualización de medios estará disponible cuando se incorpore un motor de reproducción.
                Aquí puedes organizar la estructura del proyecto.
              </p>
              <div className="mt-6 flex items-center gap-3 border border-white/8 bg-black/20 px-3 py-2">
                <Clock3 size={13} className="text-violet-300" />
                <span className="mono text-xs text-zinc-300">{formatTime(playhead)}</span>
                <span className="h-3 w-px bg-white/10" />
                <span className="mono text-[9px] text-zinc-600">PLAYHEAD</span>
              </div>
            </div>
            <span className="absolute left-4 top-4 mono text-[9px] tracking-widest text-zinc-600">MONITOR / 01</span>
            <span className="absolute right-4 top-4 mono text-[9px] tracking-widest text-zinc-600">16:9</span>
          </div>

          <div className="border border-white/8 bg-[#101012]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-4 py-3">
              <div className="flex items-center gap-2">
                <Layers3 size={15} className="text-violet-300" />
                <span className="text-xs font-medium text-zinc-200">Timeline</span>
                <span className="mono text-[9px] text-zinc-600">{clips.length} CLIPS</span>
              </div>
              <div className="flex items-center gap-2">
                <button className={`cortex-button ${activeTrack === "video" ? "cortex-button--tonal" : "cortex-button--secondary"}`} onClick={() => setActiveTrack("video")} type="button">
                  <Film size={13} /> Video
                </button>
                <button className={`cortex-button ${activeTrack === "audio" ? "cortex-button--tonal" : "cortex-button--secondary"}`} onClick={() => setActiveTrack("audio")} type="button">
                  <AudioLines size={13} /> Audio
                </button>
              </div>
            </div>

            <div className="thin-scrollbar overflow-x-auto">
              <div className="min-w-[720px]">
                <div className="grid grid-cols-[116px_minmax(0,1fr)] border-b border-white/8">
                  <div className="border-r border-white/8 px-3 py-2 mono text-[9px] text-zinc-600">PISTA / TIEMPO</div>
                  <div className="relative h-8">
                    {Array.from({ length: rulerMarks + 1 }, (_, index) => (
                      <div key={index} className="absolute top-0 h-full border-l border-white/[0.07] pl-1.5 pt-2 mono text-[9px] text-zinc-600" style={{ left: `${(index * 5 * PIXELS_PER_SECOND / (projectDuration * PIXELS_PER_SECOND)) * 100}%` }}>
                        {formatTime(index * 5)}
                      </div>
                    ))}
                  </div>
                </div>
                {(["video", "audio"] as const).map((track) => (
                  <div key={track} className="grid min-h-[76px] grid-cols-[116px_minmax(0,1fr)] border-b border-white/8 last:border-b-0">
                    <div className="flex items-center justify-between border-r border-white/8 px-3">
                      <div>
                        <p className="text-[11px] font-medium text-zinc-300">{track === "video" ? "V1 · Video" : "A1 · Audio"}</p>
                        <p className="mono mt-1 text-[8px] uppercase tracking-widest text-zinc-600">{track === "video" ? "Visual" : "Sound"}</p>
                      </div>
                      <button aria-label={mutedTracks.includes(track) ? "Activar pista" : "Silenciar pista"} className="text-zinc-600 transition hover:text-zinc-200" onClick={() => toggleMute(track)} type="button">
                        {mutedTracks.includes(track) ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                    </div>
                    <div className="relative min-h-[76px] bg-[linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)]" style={{ backgroundSize: `${PIXELS_PER_SECOND * 5}px 100%` }}>
                      {clips.filter((clip) => clip.track === track).map((clip) => (
                        <button
                          key={clip.id}
                          className={`absolute top-3 flex h-[50px] flex-col justify-center overflow-hidden border px-2 text-left transition ${toneClasses[clip.tone]} ${selectedId === clip.id ? "ring-1 ring-violet-300/70 ring-offset-1 ring-offset-[#101012]" : "opacity-75 hover:opacity-100"} ${mutedTracks.includes(track) ? "opacity-30" : ""}`}
                          onClick={() => { setSelectedId(clip.id); setActiveTrack(track); }}
                          style={{ left: `${(clip.start / projectDuration) * 100}%`, width: `${Math.max((clip.duration / projectDuration) * 100, 4)}%` }}
                          type="button"
                        >
                          <span className="truncate text-[10px] font-medium">{clip.title}</span>
                          <span className="mono mt-1 text-[8px] opacity-60">{clip.duration.toFixed(1)}s</span>
                        </button>
                      ))}
                      <button aria-label="Mover cabezal de reproducción" className="absolute inset-y-0 z-10 w-px bg-violet-300 shadow-[0_0_8px_rgba(196,181,253,.55)]" onClick={() => setPlayhead(Math.min(projectDuration, playhead + 1))} style={{ left: `${(playhead / projectDuration) * 100}%` }} type="button">
                        <span className="absolute -left-[3px] top-0 h-2 w-[7px] bg-violet-300" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 px-4 py-3">
              <div className="flex items-center gap-2">
                <Scissors size={13} className="text-zinc-500" />
                <span className="text-[10px] text-zinc-500">Selecciona un clip para editar sus propiedades.</span>
              </div>
              <button className="text-[10px] text-zinc-500 transition hover:text-violet-300" onClick={() => setPlayhead(0)} type="button">Volver al inicio ↺</button>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <section className="border border-white/8 bg-[#101012]">
            <div className="border-b border-white/8 px-4 py-3">
              <p className="mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">Inspector</p>
              <h3 className="mt-1 text-sm font-medium text-zinc-200">Propiedades del clip</h3>
            </div>
            {selectedClip ? (
              <div className="space-y-4 p-4">
                <label className="block space-y-2">
                  <span className="mono text-[9px] uppercase tracking-widest text-zinc-600">Nombre</span>
                  <input className="w-full border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-200 outline-none focus:border-violet-400/50" onChange={(event) => updateSelected({ title: event.target.value })} value={selectedClip.title} />
                </label>
                <label className="block space-y-2">
                  <span className="mono text-[9px] uppercase tracking-widest text-zinc-600">Inicio · {selectedClip.start.toFixed(1)}s</span>
                  <input className="w-full accent-violet-400" max={Math.max(0, projectDuration - selectedClip.duration)} min="0" onChange={(event) => updateSelected({ start: Number(event.target.value) })} step="0.5" type="range" value={selectedClip.start} />
                </label>
                <label className="block space-y-2">
                  <span className="mono text-[9px] uppercase tracking-widest text-zinc-600">Duración · {selectedClip.duration.toFixed(1)}s</span>
                  <input className="w-full accent-violet-400" max="30" min="0.5" onChange={(event) => updateSelected({ duration: Number(event.target.value) })} step="0.5" type="range" value={selectedClip.duration} />
                </label>
                <div className="grid grid-cols-2 gap-2 border-t border-white/8 pt-3">
                  <div>
                    <p className="mono text-[8px] text-zinc-600">PISTA</p>
                    <p className="mt-1 text-xs text-zinc-300">{selectedClip.track === "video" ? "Video 01" : "Audio 01"}</p>
                  </div>
                  <div>
                    <p className="mono text-[8px] text-zinc-600">FINALIZA</p>
                    <p className="mono mt-1 text-xs text-zinc-300">{(selectedClip.start + selectedClip.duration).toFixed(1)}s</p>
                  </div>
                </div>
                <button className="cortex-button cortex-button--danger w-full" onClick={removeSelected} type="button">
                  <Trash2 size={13} /> Eliminar clip
                </button>
              </div>
            ) : (
              <div className="p-5 text-xs leading-6 text-zinc-600">Selecciona un clip en la timeline para inspeccionar sus propiedades.</div>
            )}
          </section>

          <section className="border border-white/8 bg-[#101012] p-4">
            <p className="mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">Proyecto</p>
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Duración estimada</span><span className="mono text-zinc-300">{projectDuration.toFixed(1)}s</span></div>
              <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Pistas</span><span className="mono text-zinc-300">02</span></div>
              <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Clips</span><span className="mono text-zinc-300">{clips.length}</span></div>
              <div className="h-px bg-white/8" />
              <p className="text-[10px] leading-5 text-zinc-600">Los cambios se guardan en el almacenamiento local de este navegador. No se suben a la nube.</p>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
