import React, { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { INITIAL_NODES, INITIAL_EDGES } from '../data/networkData';

/**
 * KnowledgeNetwork.jsx
 * --------------------
 * Alternative graph-based navigation built with React Flow (@xyflow/react).
 * Cleanly styled for both Light Mode and Dark Mode.
 * Clicking any node opens its matching OS window.
 */
const NODE_ACCENTS = {
  cyan: 'border-sky-400/70 hover:shadow-[0_0_16px_rgba(56,189,248,0.4)] text-sky-700 dark:text-cyan-300 dark:border-cyan-400/60',
  purple: 'border-indigo-400/70 hover:shadow-[0_0_16px_rgba(129,140,248,0.4)] text-indigo-700 dark:text-purple-300 dark:border-purple-400/60',
  pink: 'border-pink-400/70 hover:shadow-[0_0_16px_rgba(244,114,182,0.4)] text-pink-700 dark:text-pink-300 dark:border-pink-400/60',
  emerald: 'border-emerald-400/70 hover:shadow-[0_0_16px_rgba(52,211,153,0.4)] text-emerald-700 dark:text-emerald-300 dark:border-emerald-400/60',
};

function NeonNode({ data }) {
  const accentClass = NODE_ACCENTS[data.accent] || NODE_ACCENTS.cyan;

  return (
    <div
      className={`min-w-[185px] cursor-pointer rounded-xl border bg-white/95 dark:bg-slate-900/90 px-4 py-3 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${accentClass}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!h-2.5 !w-2.5 !border-0 !bg-sky-500 dark:!bg-cyan-400"
      />

      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85">
        {data.category}
      </p>
      <p className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
        {data.label}
      </p>
      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
        {data.subtitle}
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-2.5 !w-2.5 !border-0 !bg-indigo-500 dark:!bg-purple-400"
      />
    </div>
  );
}

export default function KnowledgeNetwork({ onOpenWindow, theme = 'light' }) {
  const nodeTypes = useMemo(() => ({ neonNode: NeonNode }), []);

  const handleNodeClick = (_event, node) => {
    if (node?.data?.targetWindowId) {
      onOpenWindow(node.data.targetWindowId);
    }
  };

  return (
    <div className="relative h-full w-full pb-12">
      {/* Clean floating legend */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-sm rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 shadow-md backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90">
        <p className="font-display text-sm font-bold text-slate-900 dark:text-cyan-300">
          Knowledge Network Explorer
        </p>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
          Click any node to open its window. Drag to pan, scroll to zoom, and
          explore connections across projects, skills, and experience.
        </p>
      </div>

      <ReactFlow
        nodes={INITIAL_NODES}
        edges={INITIAL_EDGES}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        colorMode={theme}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          color={theme === 'dark' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.12)'}
          gap={26}
          size={1.2}
        />
        <Controls />
      </ReactFlow>
    </div>
  );
}
