"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { BookOpen, FileText, Plus, Search, Tag, Trash2, X } from "lucide-react";

type MemoryEntry = {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  updatedAt: number;
};

const STORAGE_KEY = "cortex-studio:memory-bank:v1";
const CATEGORIES = ["General", "Proyecto", "Estudio", "Ideas", "Referencia"] as const;
const MAX_ENTRIES = 100;
const EMPTY_FORM = { title: "", content: "", category: "General", tags: "" };

function readEntries(): MemoryEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is MemoryEntry => {
      if (!item || typeof item !== "object") return false;
      const entry = item as Record<string, unknown>;
      return typeof entry.id === "string" &&
        typeof entry.title === "string" &&
        typeof entry.content === "string" &&
        typeof entry.category === "string" &&
        Array.isArray(entry.tags) &&
        entry.tags.every((tag) => typeof tag === "string") &&
        typeof entry.updatedAt === "number";
    }).slice(0, MAX_ENTRIES);
  } catch {
    return [];
  }
}

let cachedRaw: string | null | undefined;
let cachedEntries: MemoryEntry[] = [];

function getMemorySnapshot(): MemoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedEntries;
    cachedRaw = raw;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedEntries = Array.isArray(parsed)
      ? parsed.filter((item): item is MemoryEntry => {
          if (!item || typeof item !== "object") return false;
          const entry = item as Record<string, unknown>;
          return typeof entry.id === "string" &&
            typeof entry.title === "string" &&
            typeof entry.content === "string" &&
            typeof entry.category === "string" &&
            Array.isArray(entry.tags) &&
            entry.tags.every((tag) => typeof tag === "string") &&
            typeof entry.updatedAt === "number";
        }).slice(0, MAX_ENTRIES)
      : [];
    return cachedEntries;
  } catch {
    cachedRaw = null;
    cachedEntries = [];
    return cachedEntries;
  }
}

function subscribeMemory(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cortex-memory-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cortex-memory-change", callback);
  };
}

function getServerMemorySnapshot(): MemoryEntry[] {
  return [];
}

function formatDate(timestamp: number) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(timestamp);
}

export function MemoryWorkspace() {
  const [entries, setEntries] = useState<MemoryEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [error, setError] = useState("");

  useEffect(() => {
    setEntries(readEntries());
    setHydrated(true);
  }, []);

  const selected = entries.find((entry) => entry.id === selectedId) ?? null;
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("es");
    return entries.filter((entry) => {
      const matchesCategory = category === "Todas" || entry.category === category;
      const searchable = [entry.title, entry.content, entry.category, ...entry.tags]
        .join(" ").toLocaleLowerCase("es");
      return matchesCategory && (!normalized || searchable.includes(normalized));
    }).sort((a, b) => b.updatedAt - a.updatedAt);
  }, [category, entries, query]);

  function persist(next: MemoryEntry[]) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setEntries(next);
      setError("");
      return true;
    } catch {
      setError("No se pudo guardar. Comprueba el almacenamiento disponible del navegador.");
      return false;
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = form.title.trim();
    const content = form.content.trim();
    if (!title || !content) {
      setError("El título y el contenido son obligatorios.");
      return;
    }
    const tags = [...new Set(form.tags.split(",").map((tag) => tag.trim()).filter(Boolean))]
      .slice(0, 8);
    const now = Date.now();

    if (editingId) {
      const next = entries.map((entry) => entry.id === editingId
        ? { ...entry, title: title.slice(0, 90), content: content.slice(0, 10000), category: form.category, tags, updatedAt: now }
        : entry);
      if (persist(next)) {
        setSelectedId(editingId);
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      return;
    }

    if (entries.length >= MAX_ENTRIES) {
      setError(`Has alcanzado el límite de ${MAX_ENTRIES} notas.`);
      return;
    }
    const entry: MemoryEntry = {
      id: `${now.toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.slice(0, 90),
      content: content.slice(0, 10000),
      category: form.category,
      tags,
      updatedAt: now,
    };
    if (persist([entry, ...entries])) {
      setSelectedId(entry.id);
      setForm(EMPTY_FORM);
    }
  }

  function startEdit(entry: MemoryEntry) {
    setForm({ title: entry.title, content: entry.content, category: entry.category, tags: entry.tags.join(", ") });
    setEditingId(entry.id);
    setSelectedId(entry.id);
  }

  function remove(entry: MemoryEntry) {
    if (!window.confirm(`¿Eliminar “${entry.title}” de la memoria local?`)) return;
    const next = entries.filter((item) => item.id !== entry.id);
    if (persist(next)) {
      if (selectedId === entry.id) setSelectedId(null);
      if (editingId === entry.id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
  }

  return (
    <div className="space-y-4">
      <section className="relative overflow-hidden border border-white/8 bg-[#101012]">
        <div className="pointer-events-none absolute -right-12 -top-24 size-64 rounded-full border border-amber-500/10" />
        <div className="relative flex flex-wrap items-end justify-between gap-5 p-5 sm:p-7">
          <div className="max-w-xl">
            <p className="mono text-[9px] uppercase tracking-[0.18em] text-amber-400/80">Knowledge base / 01</p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em] text-zinc-100">Una memoria que puedes consultar.</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-500">Guarda ideas, referencias y conocimiento de tus proyectos. Busca, clasifica y actualiza tus notas desde este dispositivo.</p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/8 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <BookOpen size={20} className="text-amber-400" strokeWidth={1.5} />
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">Entradas guardadas</p>
              <p className="mono mt-1 text-lg tabular-nums text-zinc-200">{String(entries.length).padStart(2, "0")} <span className="text-xs text-zinc-600">/ {MAX_ENTRIES}</span></p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-white/8 px-5 py-3">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <p className="mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">Persistencia local · privada en este navegador</p>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.82fr)]">
        <section className="min-w-0 border border-white/8 bg-[#101012]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-4 py-4 sm:px-5">
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Índice</p>
              <h3 className="mt-1 text-sm font-medium text-zinc-200">Banco de conocimiento</h3>
            </div>
            <span className="mono text-[9px] text-zinc-600">{filtered.length} RESULTADOS</span>
          </div>
          <div className="space-y-3 border-b border-white/8 p-4 sm:p-5">
            <label className="flex h-10 items-center gap-2 border border-white/10 bg-[#0b0b0d] px-3">
              <Search size={15} className="text-zinc-600" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar título, contenido o etiqueta…" className="min-w-0 flex-1 bg-transparent text-xs text-zinc-200 outline-none placeholder:text-zinc-700" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="text-zinc-600 hover:text-zinc-300"><X size={14} /></button>}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {["Todas", ...CATEGORIES].map((item) => (
                <button key={item} type="button" onClick={() => setCategory(item)} className={`press-feedback border px-2.5 py-1.5 text-[10px] transition-colors ${category === item ? "border-amber-500/35 bg-amber-500/10 text-amber-300" : "border-white/8 text-zinc-500 hover:text-zinc-300"}`}>{item}</button>
              ))}
            </div>
          </div>
          {!hydrated ? (
            <div className="grid min-h-48 place-items-center"><span className="mono text-[9px] uppercase tracking-[0.15em] text-zinc-600">Leyendo memoria local…</span></div>
          ) : filtered.length === 0 ? (
            <div className="flex min-h-52 flex-col items-center justify-center px-5 py-8 text-center">
              <FileText size={20} className="text-zinc-700" />
              <p className="mt-3 text-sm text-zinc-400">{entries.length ? "No hay coincidencias" : "Tu memoria está vacía"}</p>
              <p className="mt-1 max-w-xs text-xs leading-5 text-zinc-600">{entries.length ? "Prueba otra búsqueda o categoría." : "Crea tu primera nota para empezar a construir tu banco de conocimiento."}</p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {filtered.map((entry) => (
                <li key={entry.id}>
                  <button type="button" onClick={() => setSelectedId(entry.id)} className={`flex w-full items-start gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.025] sm:px-5 ${selectedId === entry.id ? "bg-amber-500/[0.045]" : ""}`}>
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center border border-white/8 text-zinc-500"><FileText size={14} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-zinc-200">{entry.title}</span>
                      <span className="mt-1 block line-clamp-2 text-xs leading-5 text-zinc-600">{entry.content}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="mono text-[9px] uppercase tracking-[0.1em] text-amber-500/70">{entry.category}</span>
                        {entry.tags.slice(0, 3).map((tag) => <span key={tag} className="text-[9px] text-zinc-600">#{tag}</span>)}
                      </span>
                    </span>
                    <span className="mono hidden shrink-0 text-[9px] text-zinc-700 sm:block">{formatDate(entry.updatedAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="min-w-0 border border-white/8 bg-[#101012]">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-4 sm:px-5">
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">{selected && !editingId ? "Detalle" : "Editor"}</p>
              <h3 className="mt-1 text-sm font-medium text-zinc-200">{editingId ? "Actualizar nota" : selected ? selected.title : "Nueva entrada"}</h3>
            </div>
            {editingId && <button type="button" onClick={cancelEdit} className="text-zinc-600 hover:text-zinc-300" aria-label="Cancelar edición"><X size={16} /></button>}
          </div>
          {selected && !editingId ? (
            <div className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono text-[9px] uppercase tracking-[0.12em] text-amber-400/80">{selected.category}</span>
                <span className="mono text-[9px] text-zinc-700">{formatDate(selected.updatedAt)}</span>
              </div>
              <h4 className="text-lg font-medium tracking-tight text-zinc-100">{selected.title}</h4>
              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-zinc-400">{selected.content}</p>
              {selected.tags.length > 0 && <div className="flex flex-wrap gap-2 border-t border-white/8 pt-4">{selected.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1 text-[10px] text-zinc-500"><Tag size={11} />{tag}</span>)}</div>}
              <div className="flex gap-2 border-t border-white/8 pt-4">
                <button type="button" onClick={() => startEdit(selected)} className="cortex-button cortex-button--secondary press-feedback flex-1">Editar nota</button>
                <button type="button" onClick={() => remove(selected)} className="cortex-icon-button cortex-button--danger press-feedback" aria-label="Eliminar nota"><Trash2 size={15} /></button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4 p-4 sm:p-5">
              <div>
                <label htmlFor="memory-title" className="mb-2 block text-xs text-zinc-400">Título</label>
                <input id="memory-title" required maxLength={90} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Nombre de la idea o referencia" className="h-10 w-full border border-white/10 bg-[#0b0b0d] px-3 text-sm text-zinc-200 outline-none focus:border-amber-500/50" />
              </div>
              <div>
                <label htmlFor="memory-content" className="mb-2 block text-xs text-zinc-400">Contenido</label>
                <textarea id="memory-content" required maxLength={10000} rows={7} value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} placeholder="Escribe aquí el conocimiento que quieres conservar…" className="w-full resize-y border border-white/10 bg-[#0b0b0d] px-3 py-2.5 text-sm leading-6 text-zinc-200 outline-none focus:border-amber-500/50" />
                <p className="mono mt-1 text-right text-[9px] text-zinc-700">{form.content.length.toLocaleString("es-CO")} / 10.000</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="memory-category" className="mb-2 block text-xs text-zinc-400">Categoría</label>
                  <select id="memory-category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="h-10 w-full border border-white/10 bg-[#0b0b0d] px-3 text-xs text-zinc-300 outline-none focus:border-amber-500/50">{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="memory-tags" className="mb-2 block text-xs text-zinc-400">Etiquetas</label>
                  <input id="memory-tags" value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} placeholder="IA, ideas, trabajo" className="h-10 w-full border border-white/10 bg-[#0b0b0d] px-3 text-xs text-zinc-300 outline-none focus:border-amber-500/50" />
                </div>
              </div>
              {error && <p role="alert" className="text-xs text-rose-400">{error}</p>}
              <button type="submit" disabled={!form.title.trim() || !form.content.trim() || (!editingId && entries.length >= MAX_ENTRIES)} className="cortex-button cortex-button--tonal press-feedback w-full disabled:cursor-not-allowed disabled:opacity-40"><Plus size={14} />{editingId ? "Guardar cambios" : "Guardar en memoria"}</button>
              <p className="text-[10px] leading-4 text-zinc-600">Las notas permanecen en este navegador. No se envían a servidores ni se comparten automáticamente con el mapa de Cerebro.</p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
