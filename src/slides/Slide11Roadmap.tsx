import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Layout, FolderPlus, Settings2, Building2 } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { DataConnection } from '../components/visuals/DataPacket';
import type { SlideProps } from './types';

interface FutureNode {
  id: string;
  label: string;
  detail: string;
  minStage: number;
  x: number;
  y: number;
  path: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const FUTURE_NODES: FutureNode[] = [
  {
    id: 'ui',
    label: 'Improve the user interface.',
    detail: 'Planned frontend refinement and cleaner reading experience for students and staff.',
    minStage: 1,
    x: 1110,
    y: 195,
    path: 'M 775 495 C 915 495, 955 275, 1110 275',
    Icon: Layout,
  },
  {
    id: 'docs',
    label: 'Expand the document collection.',
    detail: 'Add more official syllabi, regulations, and academic guides to the knowledge base.',
    minStage: 2,
    x: 1275,
    y: 410,
    path: 'M 775 515 C 975 515, 1085 480, 1275 480',
    Icon: FolderPlus,
  },
  {
    id: 'admin',
    label: 'Improve admin workflows.',
    detail: 'Streamline document management, batch reindexing, and quality review tools.',
    minStage: 3,
    x: 1225,
    y: 625,
    path: 'M 775 540 C 965 540, 1045 695, 1225 695',
    Icon: Settings2,
  },
  {
    id: 'depts',
    label: 'Support more academic departments.',
    detail: 'Reuse the same document-based RAG architecture across multiple university departments.',
    minStage: 3,
    x: 925,
    y: 785,
    path: 'M 730 615 C 790 740, 845 840, 925 840',
    Icon: Building2,
  },
];

const TODAY_ITEMS = [
  'Working prototype.',
  'Real knowledge base.',
  'AI-powered document search.',
  'Answers with sources.',
];

export const Slide11Roadmap: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const showVision = stage >= 4;

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">11 · Summary &amp; Next Steps</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          Conclusion &amp; Future Development
        </h2>
      </div>

      {/* Legend distinguishing Solid Implemented vs Dashed Planned */}
      <div className="absolute top-14 right-16 z-30 flex items-center gap-6 text-xs font-mono text-[#AEB9CC]">
        <span className="inline-flex items-center gap-2 text-[#F4F7FB]">
          <span className="inline-block h-0.5 w-7 bg-[#4F8CFF]" />
          Today (Implemented)
        </span>
        <span className="inline-flex items-center gap-2 text-[#7BE7FF]">
          <span className="inline-block h-0.5 w-7 border-t-2 border-dashed border-[#7BE7FF]" />
          Next (Future Development)
        </span>
      </div>

      {/* SVG Spatial Roadmap Connections */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {/* Solid active spine inside Today prototype */}
        <DataConnection
          d="M 435 535 L 555 535"
          color="#4F8CFF"
          packetColor="#7BE7FF"
          strokeWidth={3}
          reducedMotion={reducedMotion}
        />

        {/* Dashed future paths to planned destinations */}
        {FUTURE_NODES.map((node) =>
          stage >= node.minStage ? (
            <DataConnection
              key={node.id}
              d={node.path}
              color={selectedNodeId === node.id ? '#7BE7FF' : '#4F8CFF'}
              packetColor="#7BE7FF"
              dashed
              duration={2.8}
              reducedMotion={reducedMotion}
            />
          ) : null
        )}
      </svg>

      {/* LEFT ORIGIN: TODAY — WORKING PROTOTYPE */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
        className="absolute left-16 top-[275px] z-20 w-[375px] rounded-2xl border border-[#4F8CFF]/60 bg-[#151C2F]/94 p-7 shadow-2xl"
      >
        <div className="font-mono text-xs font-semibold text-[#34D399]">TODAY · IMPLEMENTED</div>
        <h3 className="mt-2 text-[28px] font-bold text-[#F4F7FB]">Working Prototype</h3>
        <ul className="mt-5 space-y-3.5">
          {TODAY_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[18px] font-medium text-[#F4F7FB]">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#34D399]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Center-Left Anchoring Core Node */}
      <div className="absolute left-[545px] top-[405px] z-20">
        <AiCore
          size={240}
          mode={showVision ? 'pulsing' : 'active'}
          label="Current System"
          reducedMotion={reducedMotion}
        />
      </div>

      {/* RIGHT EXPANSE: FUTURE DEVELOPMENT NODES (Dashed Borders & Explicit Planned Label) */}
      {FUTURE_NODES.map((node) => {
        const visible = stage >= node.minStage;
        const isSelected = selectedNodeId === node.id;
        const Icon = node.Icon;
        return (
          <motion.button
            key={node.id}
            type="button"
            onClick={() => setSelectedNodeId(isSelected ? null : node.id)}
            style={{ left: node.x, top: node.y }}
            initial={{ opacity: 0, x: 26 }}
            animate={{
              opacity: visible ? 1 : 0,
              x: visible ? 0 : 26,
              scale: isSelected ? 1.03 : 1,
            }}
            transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
            className={`absolute z-20 w-[560px] rounded-2xl border border-dashed p-5 text-left transition-all cursor-pointer ${
              isSelected
                ? 'border-[#7BE7FF] bg-[#1B2440]/95 shadow-xl'
                : 'border-[#7BE7FF]/45 bg-[#151C2F]/82 hover:border-[#7BE7FF]/80'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4F8CFF]/15 text-[#7BE7FF]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[11px] text-[#7BE7FF]/85">NEXT · FUTURE DEVELOPMENT</div>
                <div className="mt-0.5 text-[21px] font-bold text-[#F4F7FB]">{node.label}</div>
                <p className="mt-1 text-sm text-[#AEB9CC]">{node.detail}</p>
              </div>
            </div>
          </motion.button>
        );
      })}

      {/* Stage 4 — Open Horizon Vision Statement */}
      <motion.div
        className="absolute bottom-[68px] left-16 z-30"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: showVision ? 1 : 0, y: showVision ? 0 : 14 }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-[28px] font-bold tracking-tight text-[#F4F7FB]">
          One academic assistant. <span className="text-[#7BE7FF]">More possibilities.</span>
        </p>
      </motion.div>
    </div>
  );
};
