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
import { Plus, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";

type CortexNode = Node<{ label: string }, "default">;

export function CerebroCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState<CortexNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [nextBlock, setNextBlock] = useState(1);
  const selectedNode = nodes.find((node) => node.id === selectedId);

  const addBlock = () => {
    const id = `block-${nextBlock}`;
    setNodes((current) => [
      ...current.map((node) => ({ ...node, selected: false })),
      {
        id,
        type: "default",
        position: {
          x: 48,
          y: 48 + (nextBlock - 1) * 72,
        },
        data: { label: `Bloque ${nextBlock}` },
        selected: true,
      },
    ]);
    setSelectedId(id);
    setNextBlock((current) => current + 1);
  };

  const connectNodes = useCallback(
    (connection: Connection) => {
      setEdges((current) =>
        addEdge(
          {
            ...connection,
            type: "smoothstep",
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

  return (
    <div className="grid min-h-[520px] border border-white/8 bg-[#101012] md:grid-cols-[minmax(0,1fr)_280px]">
      <section className="flex min-w-0 flex-col border-b border-white/8 md:border-b-0 md:border-r">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-white/8 px-3 py-2 sm:px-4">
          <p className="mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
            {nodes.length} {nodes.length === 1 ? "bloque" : "bloques"} / diseño local
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="press-feedback flex h-9 items-center gap-2 border border-amber-500/30 bg-amber-500/10 px-3 text-xs text-amber-300 transition-colors hover:bg-amber-500/15"
              onClick={addBlock}
            >
              <Plus size={14} />
              Añadir bloque
            </button>
            <button
              type="button"
              className="press-feedback grid size-9 place-items-center border border-white/8 text-zinc-500 transition-colors hover:border-red-400/30 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Eliminar bloque seleccionado"
              title="Eliminar bloque seleccionado"
              onClick={deleteSelected}
              disabled={!selectedNode}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="cerebro-flow relative min-h-[460px] flex-1 touch-none">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={connectNodes}
            onNodeClick={(_, node) => setSelectedId(node.id)}
            onPaneClick={() => setSelectedId(null)}
            fitView
            nodesConnectable
            nodesDraggable
            elementsSelectable
            maxZoom={1.2}
            deleteKeyCode={["Backspace", "Delete"]}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#3F3F46" gap={24} size={1} variant={BackgroundVariant.Dots} />
            <Controls position="bottom-left" showInteractive={false} />
          </ReactFlow>
          {nodes.length === 0 && (
            <p className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 text-center text-sm leading-6 text-zinc-600">
              Añade un bloque vacío para empezar a ordenar tu flujo.
            </p>
          )}
        </div>
      </section>

      <aside className="min-h-36 p-4">
        <p className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">Inspector</p>
        {selectedNode ? (
          <div className="mt-4 border border-white/8 bg-[#141416] p-3">
            <p className="text-sm text-zinc-200">{selectedNode.data.label}</p>
            <p className="mono mt-2 text-[9px] uppercase text-zinc-600">Bloque sin configurar</p>
          </div>
        ) : (
          <div className="mt-4 border border-dashed border-white/10 p-4 text-xs leading-5 text-zinc-600">
            Selecciona un bloque para inspeccionarlo.
          </div>
        )}
        <p className="mt-5 text-xs leading-5 text-zinc-600">
          El lienzo solo organiza nodos y conexiones; no ejecuta tareas ni invoca proveedores.
        </p>
      </aside>
    </div>
  );
}
