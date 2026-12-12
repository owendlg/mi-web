"use client";

import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react";
import {
  Bot,
  Database,
  Network,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Workflow,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type NodeKind = "core" | "model" | "memory" | "skill" | "custom";
type CortexNodeData = {
  label: string;
  kind: NodeKind;
  detail: string;
  state: string;
};
type CortexNode = Node<CortexNodeData, "default">;
type SavedGraph = { nodes: CortexNode[]; edges: Edge[] };

const STORAGE_KEY = "cortex-studio:cerebro:v1";

const starterNodes: CortexNode[] = [
  {
    id: "core-chat",
    type: "default",
    position: { x: 80, y: 150 },
    data: {
      label: "Cortex AI",
      kind: "core",
      detail: "Punto de entrada para conversaciones y tareas.",
      state: "Interfaz local · sin proveedor",
    },
  },
  {
    id: "model-hub",
    type: "default",
    position: { x: 420, y: 30 },
    data: {
      label: "Model Hub",
      kind: "model",
      detail: "Registro previsto para proveedores y modelos.",
      state: "Sin credenciales configuradas",
    },
  },
  {
    id: "memory-core",
    type: "default",
    position: { x: 420, y: 180 },
    data: {
      label: "Memory Core",
      kind: "memory",
      detail: "Espacio destinado a conocimiento persistente.",
      state: "Almacenamiento aún no conectado",
    },
  },
  {
    id: "skills-library",
    type: "default",
    position: { x: 420, y: 330 },
    data: {
      label: "Skills Library",
      kind: "skill",
      detail: "Catálogo de instrucciones y herramientas.",
      state: "Catálogo local del repositorio",
    },
  },
];

const kindMeta: Record<NodeKind, { label: string; color: string; Icon: typeof Bot }> = {
  core: { label: "Núcleo", color: "#F59E0B", Icon: Network },
  model: { label: "Modelo", color: "#10B981", Icon: Bot },
  memory: { label: "Memoria", color: "#A1A1AA", Icon: Database },
  skill: { label: "Skill", color: "#D4A574", Icon: Sparkles },
  custom: { label: "Personalizado", color: "#A1A1AA", Icon: Workflow },
};

function isSavedGraph(value: unknown): value is SavedGraph {
  if (!value || typeof value !== "object") return false;
  const candidate = value as SavedGraph;
  return (
    Array.isArray(candidate.nodes) &&
    Array.isArray(candidate.edges) &&
    candidate.nodes.every(
      (node) =>
        typeof node?.id === "string" &&
        typeof node?.position?.x === "number" &&
        typeof node?.position?.y === "number" &&
        typeof node?.data?.label === "string" &&
        typeof node?.data?.kind === "string",
    ) &&
    candidate.edges.every(
      (edge) =>
        typeof edge?.id === "string" &&
        typeof edge?.source === "string" &&
        typeof edge?.target === "string",
    )
  );
}

export function CerebroCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState<CortexNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [nextBlock, setNextBlock] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const [storageState, setStorageState] = useState<"saved" | "unavailable">("saved");
  const selectedNode = nodes.find((node) => node.id === selectedId);
  const selectedMeta = selectedNode ? kindMeta[selectedNode.data.kind] : null;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isSavedGraph(parsed)) {
          setNodes(parsed.nodes);
          setEdges(parsed.edges);
          const largestId = parsed.nodes.reduce((largest, node) => {
            const match = node.id.match(/^block-(\d+)$/);
            return match ? Math.max(largest, Number(match[1])) : largest;
          }, 0);
          setNextBlock(largestId + 1);
        } else {
          setNodes(starterNodes);
        }
      } else {
        setNodes(starterNodes);
      }
    } catch {
      setStorageState("unavailable");
      setNodes(starterNodes);
    } finally {
      setHydrated(true);
    }
  }, [setEdges, setNodes]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }));
      setStorageState("saved");
    } catch {
      setStorageState("unavailable");
    }
  }, [edges, hydrated, nodes]);

  const addBlock = () => {
    const id = `block-${nextBlock}`;
    const newNode: CortexNode = {
      id,
      type: "default",
      position: { x: 90 + ((nextBlock - 1) % 3) * 70, y: 470 + Math.floor((nextBlock - 1) / 3) * 90 },
      data: {
        label: `Bloque ${nextBlock}`,
        kind: "custom",
        detail: "Bloque creado en este lienzo.",
        state: "Sin configurar",
      },
      selected: true,
    };
    setNodes((current) => [
      ...current.map((node) => ({ ...node, selected: false })),
      newNode,
    ]);
    setSelectedId(id);
    setNextBlock((current) => current + 1);
  };

  const connectNodes = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target || connection.source === connection.target) return;
      setEdges((current) =>
        addEdge(
          {
            ...connection,
            type: "smoothstep",
            animated: false,
            style: { stroke: "#F59E0B", strokeWidth: 1.5 },
          },
          current,
        ),
      );
    },
    [setEdges],
  );

  const deleteSelected = () => {
    if (!selectedId) return;
    setNodes((current) => current.filter((node) => node.id !== selectedId));
    setEdges((current) =>
      current.filter((edge) => edge.source !== selectedId && edge.target !== selectedId),
    );
    setSelectedId(null);
  };

  const renameSelected = (label: string) => {
    if (!selectedId || !label.trim()) return;
    setNodes((current) =>
      current.map((node) =>
        node.id === selectedId ? { ...node, data: { ...node.data, label } } : node,
      ),
    );
  };

  const resetGraph = () => {
    setNodes(starterNodes);
    setEdges([]);
    setSelectedId(null);
    setNextBlock(1);
  };

  return (
    <div className="cortex-panel grid min-h-[620px] md:grid-cols-[minmax(0,1fr)_290px]">
      <section className="flex min-w-0 flex-col border-b border-white/8 md:border-b-0 md:border-r">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-white/8 px-3 py-2 sm:px-4">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
              {nodes.length} nodos / {edges.length} conexiones
            </p>
            <p className="mono mt-1 text-[9px] text-zinc-700">
              {storageState === "saved" ? "ESTADO LOCAL · GUARDADO" : "ALMACENAMIENTO NO DISPONIBLE"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="cortex-button cortex-button--tonal press-feedback"
              onClick={addBlock}
            >
              <Plus size={14} />
              Añadir nodo
            </button>
            <button
              type="button"
              className="cortex-icon-button cortex-button--secondary press-feedback"
              aria-label="Restaurar mapa inicial"
              title="Restaurar mapa inicial"
              onClick={resetGraph}
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              className="cortex-icon-button cortex-button--danger press-feedback"
              aria-label="Eliminar nodo seleccionado"
              title="Eliminar nodo seleccionado"
              onClick={deleteSelected}
              disabled={!selectedNode}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="cerebro-flow relative min-h-[560px] flex-1 touch-none">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={connectNodes}
            onNodeClick={(_, node) => setSelectedId(node.id)}
            onPaneClick={() => setSelectedId(null)}
            fitView
            fitViewOptions={{ padding: 0.24 }}
            nodesConnectable
            nodesDraggable
            elementsSelectable
            maxZoom={1.35}
            deleteKeyCode={["Backspace", "Delete"]}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#3F3F46" gap={24} size={1} variant={BackgroundVariant.Dots} />
            <Controls position="bottom-left" showInteractive={false} />
          </ReactFlow>
          {hydrated && nodes.length === 0 && (
            <div className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 text-center">
              <Network className="mx-auto mb-3 text-zinc-700" size={24} />
              <p className="text-sm text-zinc-500">El mapa está vacío.</p>
              <p className="mt-1 text-xs text-zinc-700">Añade un nodo para construir tu flujo.</p>
            </div>
          )}
          {!hydrated && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#101012]/70">
              <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">Sincronizando mapa local…</span>
            </div>
          )}
        </div>
      </section>

      <aside className="min-h-48 p-4">
        <div className="flex items-center justify-between">
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">Inspector de nodo</p>
          <span className="mono text-[9px] text-zinc-700">01 / GRAPH</span>
        </div>
        {selectedNode && selectedMeta ? (
          <div className="mt-4">
            <div className="mb-4 flex items-center gap-3 border border-white/8 bg-[#141416] p-3">
              <span
                className="grid size-9 place-items-center border border-white/10"
                style={{ color: selectedMeta.color }}
              >
                <selectedMeta.Icon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-zinc-200">{selectedMeta.label}</p>
                <p className="mono mt-1 truncate text-[9px] text-zinc-600">{selectedNode.id}</p>
              </div>
            </div>
            <label className="mono mb-2 block text-[9px] uppercase tracking-[0.12em] text-zinc-600" htmlFor="node-label">
              Nombre del nodo
            </label>
            <input
              id="node-label"
              value={selectedNode.data.label}
              onChange={(event) => renameSelected(event.target.value)}
              maxLength={48}
              className="h-10 w-full border border-white/10 bg-[#0d0d0f] px-3 text-sm text-zinc-200 outline-none transition-colors focus:border-amber-500/60"
            />
            <p className="mt-4 text-xs leading-5 text-zinc-500">{selectedNode.data.detail}</p>
            <div className="mt-4 border-l border-amber-500/50 pl-3">
              <p className="mono text-[9px] uppercase tracking-[0.12em] text-zinc-700">Estado</p>
              <p className="mt-1 text-xs text-zinc-400">{selectedNode.data.state}</p>
            </div>
          </div>
        ) : (
          <div className="mt-4 border border-dashed border-white/10 p-4">
            <p className="text-xs leading-5 text-zinc-500">Selecciona un nodo para ver sus propiedades y cambiar su nombre.</p>
          </div>
        )}
        <div className="mt-6 border-t border-white/8 pt-4">
          <p className="mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">Leyenda</p>
          <div className="mt-3 space-y-3">
            {(["core", "model", "memory", "skill"] as NodeKind[]).map((kind) => {
              const item = kindMeta[kind];
              return (
                <div key={kind} className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="size-1.5 rounded-full" style={{ background: item.color }} />
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-6 border-t border-white/8 pt-4 text-[11px] leading-5 text-zinc-700">
          El lienzo organiza nodos y conexiones. No ejecuta tareas ni simula proveedores; las conexiones se guardan en este dispositivo.
        </p>
      </aside>
    </div>
  );
}
