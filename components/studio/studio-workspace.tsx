"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Code2,
  Film,
  FolderOpen,
  Plus,
  Trash2,
  Workflow,
} from "lucide-react";
import { useId, useState, useSyncExternalStore } from "react";

type StudioKind = "web" | "video";

type StudioProject = {
  id: string;
  name: string;
  kind: StudioKind;
  updatedAt: number;
};

const STORAGE_KEY = "cortex-studio:studio-projects:v1";
const CHANGE_EVENT = "cortex-studio:studio-projects-change";
const EMPTY_PROJECTS: StudioProject[] = [];

let cachedRaw: string | null | undefined;
let cachedProjects: StudioProject[] = EMPTY_PROJECTS;

function parseProjects(raw: string | null): StudioProject[] {
  if (!raw) return EMPTY_PROJECTS;

  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY_PROJECTS;

    return value.filter((item): item is StudioProject => {
      if (typeof item !== "object" || item === null) return false;
      const project = item as Record<string, unknown>;
      return (
        typeof project.id === "string" &&
        typeof project.name === "string" &&
        (project.kind === "web" || project.kind === "video") &&
        typeof project.updatedAt === "number"
      );
    });
  } catch {
    return EMPTY_PROJECTS;
  }
}

function getProjectsSnapshot() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedProjects = parseProjects(raw);
  }
  return cachedProjects;
}

function getServerSnapshot() {
  return EMPTY_PROJECTS;
}

function subscribeToProjects(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function persistProjects(projects: StudioProject[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    cachedRaw = undefined;
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

function formatDate(timestamp: number) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(timestamp);
}

export function StudioWorkspace() {
  const projects = useSyncExternalStore(
    subscribeToProjects,
    getProjectsSnapshot,
    getServerSnapshot,
  );
  const nameId = useId();
  const kindId = useId();
  const [name, setName] = useState("");
  const [kind, setKind] = useState<StudioKind>("web");
  const [storageError, setStorageError] = useState(false);

  function createProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    const project: StudioProject = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName.slice(0, 56),
      kind,
      updatedAt: Date.now(),
    };

    const saved = persistProjects([project, ...projects].slice(0, 12));
    setStorageError(!saved);
    if (saved) setName("");
  }

  function deleteProject(id: string) {
    setStorageError(!persistProjects(projects.filter((project) => project.id !== id)));
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden border border-white/8 bg-[#101012]">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[42%] opacity-70" aria-hidden="true">
          <div className="absolute right-[-5rem] top-[-8rem] size-72 rounded-full border border-violet-500/10" />
          <div className="absolute right-[-2rem] top-[-5rem] size-56 rounded-full border border-violet-500/10" />
          <div className="absolute right-8 top-10 size-28 rounded-full border border-violet-500/15" />
          <div className="absolute right-[5.4rem] top-[5.4rem] size-2 rounded-full bg-violet-400 shadow-[0_0_18px_rgba(139,92,246,0.5)]" />
        </div>
        <div className="relative grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="mono text-[10px] uppercase tracking-[0.2em] text-violet-400/80">
              Workbench / 01
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-[-0.04em] text-zinc-100 sm:text-3xl">
              Un espacio para construir.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
              Prepara proyectos web y piezas audiovisuales desde un mismo punto.
              Tus proyectos recientes se guardan en este dispositivo.
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/8 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <span className="grid size-10 place-items-center border border-violet-500/20 bg-violet-500/[0.06] text-violet-400">
              <Workflow size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Workspace</p>
              <p className="mt-1 text-sm text-zinc-300">Local / privado</p>
            </div>
          </div>
        </div>
        <div className="relative flex flex-wrap border-t border-white/8">
          <div className="flex min-w-0 flex-1 items-center gap-2 px-5 py-3">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              Almacenamiento del navegador
            </span>
          </div>
          <div className="border-l border-white/8 px-5 py-3">
            <span className="mono text-[9px] tabular-nums text-zinc-500">
              {String(projects.length).padStart(2, "0")} / 12 proyectos
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
        <div className="border border-white/8 bg-[#101012]">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">Entornos</p>
              <h3 className="mt-1 text-sm font-medium text-zinc-200">Abrir una herramienta</h3>
            </div>
            <span className="mono text-[9px] text-zinc-600">02 MODOS</span>
          </div>
          <div className="grid md:grid-cols-2">
            <Link
              href="/video/create"
              className="group press-feedback flex min-h-44 flex-col justify-between border-b border-white/8 p-5 transition-colors hover:bg-white/[0.025] md:border-b-0 md:border-r"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center border border-white/10 bg-white/[0.025] text-zinc-300 transition-colors group-hover:border-violet-500/30 group-hover:text-violet-300">
                  <Film size={18} strokeWidth={1.6} />
                </span>
                <ArrowUpRight size={16} className="text-zinc-700 transition-colors group-hover:text-violet-300" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-200">Producción audiovisual</h4>
                <p className="mt-2 max-w-xs text-xs leading-5 text-zinc-600">
                  Organiza conceptos, guiones y escenas para tus videos.
                </p>
                <p className="mono mt-4 text-[9px] uppercase tracking-[0.14em] text-violet-500/70">
                  Abrir creador
                </p>
              </div>
            </Link>
            <Link
              href="/video/editor"
              className="group press-feedback flex min-h-44 flex-col justify-between p-5 transition-colors hover:bg-white/[0.025]"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center border border-white/10 bg-white/[0.025] text-zinc-300 transition-colors group-hover:border-violet-500/30 group-hover:text-violet-300">
                  <Code2 size={18} strokeWidth={1.6} />
                </span>
                <ArrowUpRight size={16} className="text-zinc-700 transition-colors group-hover:text-violet-300" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-200">Editor audiovisual</h4>
                <p className="mt-2 max-w-xs text-xs leading-5 text-zinc-600">
                  Accede al espacio de montaje, vista previa y timeline.
                </p>
                <p className="mono mt-4 text-[9px] uppercase tracking-[0.14em] text-violet-500/70">
                  Abrir editor
                </p>
              </div>
            </Link>
          </div>
          <div className="flex items-start gap-3 border-t border-white/8 bg-[#0d0d0f] px-5 py-3">
            <span className="mono mt-0.5 text-[9px] text-zinc-600">INFO</span>
            <p className="text-[11px] leading-5 text-zinc-600">
              Las herramientas enlazadas aún no tienen proveedores de generación conectados.
              No se realizan exportaciones ni ejecuciones simuladas.
            </p>
          </div>
        </div>

        <div className="border border-white/8 bg-[#101012]">
          <div className="border-b border-white/8 px-5 py-4">
            <p className="mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">Nuevo espacio</p>
            <h3 className="mt-1 text-sm font-medium text-zinc-200">Registrar proyecto</h3>
          </div>
          <form onSubmit={createProject} className="space-y-4 p-5">
            <div>
              <label htmlFor={nameId} className="mb-2 block text-xs text-zinc-400">Nombre del proyecto</label>
              <input
                id={nameId}
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={56}
                placeholder="Ej. Campaña de lanzamiento"
                className="h-10 w-full border border-white/10 bg-[#0b0b0d] px-3 text-sm text-zinc-200 outline-none transition-colors placeholder:text-zinc-700 focus:border-violet-500/50"
              />
            </div>
            <div>
              <label htmlFor={kindId} className="mb-2 block text-xs text-zinc-400">Tipo de proyecto</label>
              <select
                id={kindId}
                value={kind}
                onChange={(event) => setKind(event.target.value as StudioKind)}
                className="h-10 w-full border border-white/10 bg-[#0b0b0d] px-3 text-sm text-zinc-300 outline-none focus:border-violet-500/50"
              >
                <option value="web">Web / interfaz</option>
                <option value="video">Video / audiovisual</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={!name.trim() || projects.length >= 12}
              className="press-feedback flex h-10 w-full items-center justify-center gap-2 border border-violet-500/30 bg-violet-500/10 px-4 text-xs font-medium text-violet-300 transition-colors hover:bg-violet-500/[0.16] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={15} />
              Crear registro local
            </button>
            <p className="text-[10px] leading-4 text-zinc-600">
              Se guarda el nombre y el tipo en este navegador. No crea archivos ni sincroniza con la nube.
            </p>
            {storageError && (
              <p role="alert" className="text-xs text-rose-400">
                No se pudo guardar. Revisa el espacio disponible del navegador.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="border border-white/8 bg-[#101012]">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">Actividad local</p>
            <h3 className="mt-1 text-sm font-medium text-zinc-200">Proyectos recientes</h3>
          </div>
          <span className="mono text-[9px] text-zinc-600">LOCAL STORAGE</span>
        </div>

        {projects.length === 0 ? (
          <div className="flex min-h-36 flex-col items-center justify-center px-5 py-8 text-center">
            <FolderOpen size={20} strokeWidth={1.4} className="text-zinc-600" />
            <p className="mt-3 text-sm text-zinc-400">Todavía no hay proyectos registrados</p>
            <p className="mt-1 text-xs text-zinc-600">Crea un registro para tenerlo a mano en este espacio.</p>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {projects.map((project) => (
              <li key={project.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                <span className="grid size-9 shrink-0 place-items-center border border-white/8 bg-white/[0.02] text-zinc-400">
                  {project.kind === "web" ? <Code2 size={16} /> : <Film size={16} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-zinc-200">{project.name}</p>
                  <p className="mono mt-1 text-[9px] uppercase tracking-[0.12em] text-zinc-600">
                    {project.kind === "web" ? "Web / interfaz" : "Video / audiovisual"}
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 text-[10px] text-zinc-600 sm:flex">
                  <Clock3 size={12} />
                  {formatDate(project.updatedAt)}
                </span>
                <button
                  type="button"
                  onClick={() => deleteProject(project.id)}
                  className="press-feedback grid size-9 shrink-0 place-items-center border border-transparent text-zinc-600 transition-colors hover:border-rose-500/20 hover:text-rose-400"
                  aria-label={`Eliminar registro de ${project.name}`}
                  title="Eliminar registro"
                >
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
