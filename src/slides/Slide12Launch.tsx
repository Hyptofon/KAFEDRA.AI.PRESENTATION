import React from 'react';
import { motion } from 'motion/react';
import { AiCore } from '../components/visuals/AiCore';
import type { SlideProps } from './types';

const CONVERGING_ARTIFACTS = [
  { label: 'PDF · DOCX · XLSX · TXT', startX: 280, startY: 230 },
  { label: 'Hybrid RAG Search', startX: 1640, startY: 230 },
  { label: 'AI Instructions', startX: 300, startY: 760 },
  { label: 'Verified Sources', startX: 1620, startY: 760 },
];

const PHRASES = ['Real questions.', 'Real documents.', 'Real answers.'];

export const Slide12Launch: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const isActivated = stage >= 1;
  const showPhrases = stage >= 2;
  const showReadyInput = stage >= 3;

  return (
    <div className="relative h-full w-full overflow-hidden flex flex-col items-center justify-center">
      {/* Top Quiet Marker */}
      <div className="absolute top-10 inset-x-16 z-20 flex items-center justify-between text-xs font-mono text-[#7BE7FF]/75">
        <span>Kafedra.AI · Live Demonstration Transition</span>
        <span>12 / 12</span>
      </div>

      {/* Stage 0 -> 1 Converging Recurring Presentation Artifacts */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {isActivated && !reducedMotion && (
          <motion.circle
            cx="960"
            cy="355"
            r={120}
            fill="none"
            stroke="#7BE7FF"
            strokeWidth="1.8"
            style={{ transformOrigin: '960px 355px' }}
            initial={{ scale: 0.75, opacity: 0.75 }}
            animate={{ scale: 6.4, opacity: 0 }}
            transition={{ duration: 1.7, ease: 'easeOut' }}
          />
        )}
      </svg>

      {CONVERGING_ARTIFACTS.map((item, idx) => (
        <motion.div
          key={item.label}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#4F8CFF]/40 bg-[#151C2F]/85 px-4 py-2 font-mono text-xs text-[#7BE7FF]"
          initial={{ left: item.startX, top: item.startY, opacity: 0.9, scale: 1 }}
          animate={
            isActivated
              ? { left: 960, top: 355, opacity: 0, scale: 0.35 }
              : { left: item.startX, top: item.startY, opacity: 0.85, scale: 1 }
          }
          transition={{
            duration: reducedMotion ? 0.15 : 0.9,
            delay: idx * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {item.label}
        </motion.div>
      ))}

      {/* Central Focused AI Core */}
      <motion.div
        className="relative z-20 -mt-12"
        initial={{ scale: 0.86, opacity: 0.85 }}
        animate={{ scale: isActivated ? 1.04 : 0.9, opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <AiCore
          size={300}
          mode={isActivated ? 'launch' : 'activating'}
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Main Launch Headline (Stage 1+) */}
      <motion.div
        className="relative z-20 mt-8 text-center px-16"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: isActivated ? 1 : 0, y: isActivated ? 0 : 24 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="text-[64px] font-extrabold leading-[1.08] tracking-tight text-[#F4F7FB]"
          style={{ textShadow: '0 8px 34px rgba(79,140,255,0.34)' }}
        >
          Let&apos;s See <span className="text-[#7BE7FF]">Kafedra.AI</span> in Action
        </h1>
      </motion.div>

      {/* Sequential Triad Phrases (Stage 2+) */}
      <div className="relative z-20 mt-7 flex items-center justify-center gap-12">
        {PHRASES.map((phrase, idx) => (
          <motion.span
            key={phrase}
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: showPhrases ? 1 : 0,
              y: showPhrases ? 0 : 14,
            }}
            transition={{
              duration: reducedMotion ? 0.1 : 0.55,
              delay: showPhrases ? idx * 0.22 : 0,
            }}
            className="text-[28px] font-semibold tracking-tight text-[#AEB9CC]"
          >
            {phrase}
          </motion.span>
        ))}
      </div>

      {/* Conceptual Ready-State Query Interface (Stage 3) */}
      <motion.div
        className="relative z-20 mt-12 w-[820px]"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: showReadyInput ? 1 : 0, y: showReadyInput ? 0 : 22 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="flex items-center justify-between rounded-2xl border border-[#7BE7FF]/55 bg-[#151C2F]/90 px-8 py-6"
          style={{ boxShadow: '0 0 42px rgba(79,140,255,0.22), 0 18px 40px rgba(5,9,20,0.55)' }}
        >
          <div className="flex items-center text-[24px] font-medium text-[#AEB9CC]">
            <span>Ask your question...</span>
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-7 w-[3px] rounded-full bg-[#7BE7FF] animate-cursor-blink"
            />
          </div>
          <span className="font-mono text-xs text-[#7BE7FF]/80">
            Ready for live demo
          </span>
        </div>
        <p className="mt-4 text-center text-sm text-[#AEB9CC]/75">
          Switch to the real Kafedra.AI application for the live practical demonstration.
        </p>
      </motion.div>
    </div>
  );
};
