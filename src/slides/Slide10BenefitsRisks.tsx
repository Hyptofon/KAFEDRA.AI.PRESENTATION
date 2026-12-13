import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileCheck, AlertCircle, Sparkles, ShieldAlert, Users } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import type { SlideProps } from './types';

export const Slide10BenefitsRisks: React.FC<SlideProps> = ({ stage, reducedMotion, replayNonce }) => {
  const [focusSide, setFocusSide] = useState<'both' | 'benefits' | 'risks'>('both');
  const [promptMode, setPromptMode] = useState<'vague' | 'specific'>('vague');
  const [manualPromptOverride, setManualPromptOverride] = useState<boolean>(false);

  useEffect(() => {
    setManualPromptOverride(false);
    setPromptMode('vague');
  }, [replayNonce]);

  useEffect(() => {
    if (manualPromptOverride) return;
    if (stage >= 4) {
      setPromptMode('specific');
    } else {
      setPromptMode('vague');
    }
  }, [stage, manualPromptOverride]);

  const showFaster = stage >= 0;
  const showRepetitive = stage >= 1;
  const showMissingData = stage >= 2;
  const showPromptCompare = stage >= 3 || manualPromptOverride;
  const showHumanCheck = stage >= 4;
  const showBalance = stage >= 5;

  const effectivePromptMode = showPromptCompare ? promptMode : 'vague';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">10 · Balanced Evaluation</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          Benefits and Risks
        </h2>
      </div>

      {/* Optional Side Focus Controls */}
      <div className="absolute top-12 right-16 z-30 flex items-center gap-1 rounded-xl border border-[#4F8CFF]/30 bg-[#151C2F] p-1">
        {(
          [
            ['both', 'Balanced view'],
            ['benefits', 'Benefits'],
            ['risks', 'Risks'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFocusSide(key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              focusSide === key
                ? 'bg-[#4F8CFF] text-[#0B1020]'
                : 'text-[#AEB9CC] hover:text-[#F4F7FB]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Center Connecting AI Identity */}
      <div className="pointer-events-none absolute left-1/2 top-[480px] z-20 -translate-x-1/2 -translate-y-1/2">
        <AiCore size={160} mode={showBalance ? 'pulsing' : 'active'} reducedMotion={reducedMotion} />
      </div>

      {/* SPLIT-SCREEN MAIN CONTENT */}
      <div className="absolute top-[195px] inset-x-16 z-20 grid grid-cols-2 gap-[148px]">
        {/* LEFT SIDE: BENEFITS (Blue / Cyan Controlled Lighting) */}
        <motion.div
          animate={{ opacity: focusSide === 'risks' ? 0.35 : 1 }}
          transition={{ duration: 0.35 }}
          className="space-y-5"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-[#7BE7FF]" aria-hidden="true" />
            <h3 className="text-[30px] font-bold text-[#7BE7FF]">Benefits</h3>
          </div>

          {/* Visual Demo 1: Multi-doc hunting -> 1 natural question + sourced answer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showFaster ? 1 : 0.25, y: showFaster ? 0 : 16 }}
            className="rounded-2xl border border-[#4F8CFF]/40 bg-[#151C2F]/92 p-5"
          >
            <div className="text-lg font-bold text-[#F4F7FB]">Faster access to information.</div>
            <div className="mt-1 text-sm text-[#AEB9CC]">Easier document search.</div>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#0B1020] p-3.5 border border-[#4F8CFF]/25">
              <div className="flex gap-1.5 font-mono text-xs text-[#AEB9CC]">
                <span className="rounded bg-[#1B2440] px-2 py-1">PDF</span>
                <span className="rounded bg-[#1B2440] px-2 py-1">DOCX</span>
                <span className="rounded bg-[#1B2440] px-2 py-1">XLSX</span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
              <div className="text-xs font-semibold text-[#7BE7FF]">1 Question</div>
              <ArrowRight className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
              <div className="text-xs font-semibold text-[#34D399]">Sourced Answer</div>
            </div>
          </motion.div>

          {/* Visual Demo 2: Less Repetitive Work */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showRepetitive ? 1 : 0.25, y: showRepetitive ? 0 : 16 }}
            className="rounded-2xl border border-[#4F8CFF]/35 bg-[#151C2F]/92 p-5"
          >
            <div className="text-lg font-bold text-[#F4F7FB]">Less repetitive work.</div>
            <div className="mt-3.5 space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-[#4F8CFF]/25 bg-[#0B1020] px-3.5 py-2.5 text-xs text-[#AEB9CC]">
                <span>Repeated routine questions from students &amp; applicants</span>
                <span className="font-mono text-[#7BE7FF]">Shared KB</span>
              </div>
              <div className="text-xs text-[#AEB9CC]">
                Helps staff spend less time answering identical document lookup questions.
              </div>
            </div>
          </motion.div>

          {/* Visual Demo 3: Support for students and staff */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showRepetitive ? 1 : 0.25, y: showRepetitive ? 0 : 16 }}
            className="flex items-center gap-4 rounded-2xl border border-[#7BE7FF]/35 bg-[#151C2F]/92 p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4F8CFF]/15 text-[#7BE7FF]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#F4F7FB]">
                Support for students and staff.
              </div>
              <div className="mt-0.5 text-xs text-[#AEB9CC]">
                Students, applicants, and department staff share one searchable academic source base.
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE: RISKS & RESPONSIBILITY (Muted Amber / Neutral Lighting) */}
        <motion.div
          animate={{ opacity: focusSide === 'benefits' ? 0.35 : 1 }}
          transition={{ duration: 0.35 }}
          className="space-y-5"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-[#F5B841]" aria-hidden="true" />
            <h3 className="text-[30px] font-bold text-[#F5B841]">Risks</h3>
          </div>

          {/* Visual Demo 3: Missing Data & AI Mistakes */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showMissingData ? 1 : 0.25, y: showMissingData ? 0 : 16 }}
            className="rounded-2xl border border-[#F5B841]/40 bg-[#151C2F]/92 p-5"
          >
            <div className="text-lg font-bold text-[#F4F7FB]">
              AI can make mistakes. Documents may be incomplete.
            </div>
            <div className="mt-3.5 flex items-center gap-4 rounded-xl border border-dashed border-[#F5B841]/55 bg-[#0B1020] p-3.5">
              <AlertCircle className="h-5 w-5 shrink-0 text-[#F5B841]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#AEB9CC]">
                <span className="font-semibold text-[#F5B841]">Empty document slot:</span> If a file
                is missing or outdated, the assistant cannot invent verified facts.
              </div>
            </div>
          </motion.div>

          {/* Visual Demo 4: Interactive Vague vs Specific Prompt Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showPromptCompare ? 1 : 0.25, y: showPromptCompare ? 0 : 16 }}
            className="rounded-2xl border border-[#F5B841]/40 bg-[#151C2F]/92 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-lg font-bold text-[#F4F7FB]">
                Unclear questions can cause problems.
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-[#0B1020] p-1 border border-[#4F8CFF]/25">
                <button
                  type="button"
                  onClick={() => {
                    setManualPromptOverride(true);
                    setPromptMode('vague');
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    effectivePromptMode === 'vague'
                      ? 'bg-[#F5B841] text-[#0B1020]'
                      : 'text-[#AEB9CC]'
                  }`}
                >
                  Vague
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setManualPromptOverride(true);
                    setPromptMode('specific');
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    effectivePromptMode === 'specific'
                      ? 'bg-[#7BE7FF] text-[#0B1020]'
                      : 'text-[#AEB9CC]'
                  }`}
                >
                  Specific
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-[#4F8CFF]/25 bg-[#0B1020] p-3.5">
              <div className="font-mono text-[11px] text-[#AEB9CC]">
                {effectivePromptMode === 'vague'
                  ? 'SIMPLE PROMPT (CONCEPTUAL PREVIEW)'
                  : 'IMPROVED PROMPT (CONCEPTUAL PREVIEW)'}
              </div>
              <div className="mt-1.5 text-[16px] font-semibold text-[#F4F7FB]">
                {effectivePromptMode === 'vague'
                  ? '“Tell me about the programmes.”'
                  : '“Compare the programmes using the uploaded documents.”'}
              </div>
            </div>
          </motion.div>

          {/* Visual Demo 5: Human Verification */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: showHumanCheck ? 1 : 0.25, y: showHumanCheck ? 0 : 16 }}
            className="flex items-center gap-4 rounded-2xl border border-[#34D399]/40 bg-[#151C2F]/92 p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#34D399]/15 text-[#34D399]">
              <FileCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#F4F7FB]">
                Important answers need human verification.
              </div>
              <div className="mt-0.5 text-xs text-[#AEB9CC]">
                Always confirm critical academic decisions against the linked source document.
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stage 5 — Balanced Closing Statement */}
      <motion.div
        className="absolute bottom-[68px] inset-x-0 z-30 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: showBalance ? 1 : 0, y: showBalance ? 0 : 12 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[30px] font-bold tracking-tight text-[#F4F7FB]">
          Useful AI. <span className="text-[#7BE7FF]">Responsible use.</span>
        </p>
      </motion.div>
    </div>
  );
};
