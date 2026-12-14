import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileUp, CheckCircle2, Sparkles, Languages } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { DataConnection } from '../components/visuals/DataPacket';
import type { SlideProps } from './types';

interface CapabilityMeta {
  id: number;
  label: string;
  x: number;
  y: number;
  path: string;
}

const CAPABILITIES: CapabilityMeta[] = [
  { id: 0, label: 'Ask naturally.', x: 105, y: 215, path: 'M 555 315 C 675 330, 760 400, 845 470' },
  { id: 1, label: 'Search real documents.', x: 105, y: 455, path: 'M 555 540 L 820 530' },
  { id: 2, label: 'English & Ukrainian.', x: 105, y: 695, path: 'M 555 770 C 675 740, 760 645, 845 585' },
  { id: 3, label: 'Clear, structured answers.', x: 1365, y: 215, path: 'M 1365 315 C 1245 330, 1160 400, 1075 470' },
  { id: 4, label: 'Context-aware conversations.', x: 1365, y: 455, path: 'M 1365 540 L 1100 530' },
  { id: 5, label: 'Document administration.', x: 1365, y: 695, path: 'M 1365 770 C 1245 740, 1160 645, 1075 585' },
];

export const Slide05Capabilities: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [manualCap, setManualCap] = useState<number | null>(null);
  const [replayCount, setReplayCount] = useState(0);

  const isAllActive = stage >= 6 && manualCap === null;
  const activeIdx = manualCap !== null ? manualCap : stage < 6 ? stage : -1;

  const isVisible = (idx: number) => stage >= idx || manualCap === idx;
  const isFocused = (idx: number) => isAllActive || activeIdx === idx;

  const handleSelectCapability = (idx: number) => {
    setManualCap((prev) => (prev === idx ? null : idx));
    setReplayCount((c) => c + 1);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-12 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">05 · Capabilities</div>
        <h2 className="mt-1.5 text-[46px] font-bold tracking-tight text-[#F4F7FB]">
          Core Capabilities
        </h2>
      </div>

      <div className="absolute top-14 right-16 z-30 text-sm text-[#AEB9CC]">
        Click any capability to replay its micro-demo
      </div>

      {/* SVG Connections from 6 Capabilities to Central Core */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {CAPABILITIES.map((cap) =>
          isVisible(cap.id) ? (
            <DataConnection
              key={cap.id}
              d={cap.path}
              active={isFocused(cap.id)}
              color={isFocused(cap.id) ? '#4F8CFF' : '#2A385C'}
              packetColor="#7BE7FF"
              showPacket={isFocused(cap.id)}
              reducedMotion={reducedMotion}
            />
          ) : null
        )}
      </svg>

      {/* Central Persistent AI Core */}
      <div className="absolute left-1/2 top-[395px] z-20 -translate-x-1/2">
        <AiCore
          size={265}
          mode={isAllActive ? 'pulsing' : 'active'}
          label="Kafedra.AI"
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Capability 1: Ask naturally */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(0)}
        aria-label="Replay capability 1: Ask naturally"
        style={{ left: CAPABILITIES[0].x, top: CAPABILITIES[0].y }}
        initial={{ opacity: 0, x: -24 }}
        animate={{
          opacity: isVisible(0) ? (isFocused(0) ? 1 : 0.42) : 0,
          x: isVisible(0) ? 0 : -24,
          scale: isFocused(0) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(0) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="text-lg font-bold text-[#F4F7FB]">Ask naturally.</div>
        <div
          key={`cap0-${replayCount}-${activeIdx === 0}`}
          className="mt-4 rounded-xl border border-[#4F8CFF]/35 bg-[#0B1020] px-4 py-3.5"
        >
          <div className="text-xs font-mono text-[#7BE7FF]/80">Natural academic prompt</div>
          <div className="mt-1.5 flex items-center text-[17px] text-[#F4F7FB]">
            <motion.span
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: reducedMotion ? 0.1 : 1.15, ease: 'linear' }}
              className="inline-block whitespace-nowrap overflow-hidden"
            >
              What subjects are in the programme?
            </motion.span>
            <span className="ml-1 inline-block h-5 w-0.5 bg-[#7BE7FF] animate-cursor-blink" />
          </div>
        </div>
        <div className="mt-2.5 text-xs text-[#AEB9CC]">Just ask like a person — no exact file names needed.</div>
      </motion.button>

      {/* Capability 2: Search real documents */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(1)}
        aria-label="Replay capability 2: Search real documents"
        style={{ left: CAPABILITIES[1].x, top: CAPABILITIES[1].y }}
        initial={{ opacity: 0, x: -24 }}
        animate={{
          opacity: isVisible(1) ? (isFocused(1) ? 1 : 0.42) : 0,
          x: isVisible(1) ? 0 : -24,
          scale: isFocused(1) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(1) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="text-lg font-bold text-[#F4F7FB]">Search real documents.</div>
        <div className="relative mt-3.5 grid grid-cols-4 gap-2.5 overflow-hidden rounded-xl bg-[#0B1020] p-3 border border-[#4F8CFF]/25">
          {['PDF', 'DOCX', 'XLSX', 'TXT'].map((fmt, idx) => {
            const matched = idx === 0 || idx === 2;
            return (
              <div
                key={fmt}
                className={`rounded-lg border p-2.5 text-center transition-all ${
                  matched && isFocused(1)
                    ? 'border-[#7BE7FF] bg-[#4F8CFF]/20 text-[#F4F7FB]'
                    : 'border-[#4F8CFF]/15 bg-[#151C2F]/60 text-[#AEB9CC]/50'
                }`}
              >
                <div className="font-mono text-xs font-semibold">{fmt}</div>
                <div className="mt-2 space-y-1">
                  <div className={`h-1.5 rounded ${matched ? 'bg-[#7BE7FF]/80' : 'bg-[#AEB9CC]/20'}`} />
                  <div className="h-1 w-3/4 rounded bg-[#AEB9CC]/20" />
                </div>
              </div>
            );
          })}
          {!reducedMotion && isFocused(1) && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#7BE7FF]/35 to-transparent"
              initial={{ left: '-12%' }}
              animate={{ left: ['-12%', '108%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>
        <div className="mt-2.5 text-xs text-[#AEB9CC]">Finds the right pages across PDF, Word, Excel, and text files.</div>
      </motion.button>

      {/* Capability 3: English & Ukrainian */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(2)}
        aria-label="Replay capability 3: English and Ukrainian"
        style={{ left: CAPABILITIES[2].x, top: CAPABILITIES[2].y }}
        initial={{ opacity: 0, x: -24 }}
        animate={{
          opacity: isVisible(2) ? (isFocused(2) ? 1 : 0.42) : 0,
          x: isVisible(2) ? 0 : -24,
          scale: isFocused(2) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(2) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#F4F7FB]">English &amp; Ukrainian.</span>
          <Languages className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
        </div>
        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center gap-3 rounded-lg border border-[#4F8CFF]/35 bg-[#0B1020] px-3.5 py-2.5 text-sm">
            <span className="font-mono text-xs font-bold text-[#7BE7FF]">EN</span>
            <span className="text-[#F4F7FB]">What subjects can I study?</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-[#7BE7FF]/35 bg-[#0B1020] px-3.5 py-2.5 text-sm">
            <span className="font-mono text-xs font-bold text-[#4F8CFF]">UA</span>
            <span className="text-[#F4F7FB]">Які предмети я можу вивчати?</span>
          </div>
        </div>
      </motion.button>

      {/* Capability 4: Clear, structured answers */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(3)}
        aria-label="Replay capability 4: Clear, structured answers"
        style={{ left: CAPABILITIES[3].x, top: CAPABILITIES[3].y }}
        initial={{ opacity: 0, x: 24 }}
        animate={{
          opacity: isVisible(3) ? (isFocused(3) ? 1 : 0.42) : 0,
          x: isVisible(3) ? 0 : 24,
          scale: isFocused(3) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(3) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#F4F7FB]">Clear, structured answers.</span>
          <Sparkles className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
        </div>
        <div className="mt-3.5 rounded-xl border border-[#7BE7FF]/40 bg-[#0B1020] p-3.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#7BE7FF]">
            <span>KAFEDRA.AI REPLY</span>
            <span className="text-[#34D399]">From uploaded files</span>
          </div>
          <div className="mt-1.5 text-xs leading-relaxed text-[#F4F7FB]">
            Core courses include Algorithms, Databases, and Computer Systems.
          </div>
        </div>
        <div className="mt-2.5 text-xs text-[#AEB9CC]">Turns long university documents into short, easy-to-read replies.</div>
      </motion.button>

      {/* Capability 5: Context-aware conversations */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(4)}
        aria-label="Replay capability 5: Context-aware conversations"
        style={{ left: CAPABILITIES[4].x, top: CAPABILITIES[4].y }}
        initial={{ opacity: 0, x: 24 }}
        animate={{
          opacity: isVisible(4) ? (isFocused(4) ? 1 : 0.42) : 0,
          x: isVisible(4) ? 0 : 24,
          scale: isFocused(4) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(4) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="text-lg font-bold text-[#F4F7FB]">Context-aware conversations.</div>
        <div className="mt-3 space-y-2">
          <div className="rounded-lg border border-[#4F8CFF]/30 bg-[#0B1020] px-3.5 py-2 text-xs text-[#AEB9CC]">
            1. <span className="text-[#F4F7FB] font-medium">Tell me about Computer Science.</span>
          </div>
          <div className="flex items-center gap-2 pl-4">
            <div className="h-4 w-4 border-b-2 border-l-2 border-[#7BE7FF] rounded-bl" aria-hidden="true" />
            <div className="flex-1 rounded-lg border border-[#7BE7FF]/50 bg-[#1B2440] px-3.5 py-2 text-xs text-[#F4F7FB]">
              2. What subjects are included? <span className="text-[#7BE7FF]">(linked context)</span>
            </div>
          </div>
        </div>
      </motion.button>

      {/* Capability 6: Document administration */}
      <motion.button
        type="button"
        onClick={() => handleSelectCapability(5)}
        aria-label="Replay capability 6: Document administration"
        style={{ left: CAPABILITIES[5].x, top: CAPABILITIES[5].y }}
        initial={{ opacity: 0, x: 24 }}
        animate={{
          opacity: isVisible(5) ? (isFocused(5) ? 1 : 0.42) : 0,
          x: isVisible(5) ? 0 : 24,
          scale: isFocused(5) && !isAllActive ? 1.03 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute z-20 w-[450px] h-[200px] rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
          isFocused(5) ? 'border-[#7BE7FF]/75 bg-[#151C2F]/95 shadow-xl' : 'border-[#4F8CFF]/20 bg-[#151C2F]/70'
        }`}
      >
        <div className="text-lg font-bold text-[#F4F7FB]">Document administration.</div>
        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#4F8CFF]/45 bg-[#0B1020] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <FileUp className="h-5 w-5 text-[#4F8CFF]" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#F4F7FB]">Upload &amp; Update Files</div>
              <div className="text-xs text-[#AEB9CC]">Protected staff panel</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#34D399]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Ready
          </div>
        </div>
        <div className="mt-2.5 text-xs text-[#AEB9CC]">Add new documents and adjust assistant rules anytime.</div>
      </motion.button>

      {/* Stage 6 Closing Summary */}
      <motion.div
        className="absolute bottom-[68px] inset-x-0 z-30 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: stage >= 6 ? 1 : 0, y: stage >= 6 ? 0 : 12 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[28px] font-bold tracking-tight text-[#7BE7FF]">
          More than a simple chatbot.
        </p>
      </motion.div>
    </div>
  );
};
