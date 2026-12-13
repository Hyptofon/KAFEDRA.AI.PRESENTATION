import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, AlertTriangle, Play, RotateCcw } from 'lucide-react';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

export const Slide09Testing: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [manualReplay, setManualReplay] = useState(0);
  const [matrixReplay, setMatrixReplay] = useState(0);

  const showVerifyLine = stage >= 1;
  const showGapCorrected = stage >= 2;
  const showApiMatrix = stage >= 3;
  const showScopeMetrics = stage >= 4;
  const showClosing = stage >= 5;

  const andriiPose =
    stage === 0 ? 'inspecting' : stage === 1 ? 'checking' : stage === 2 ? 'inspecting' : 'checking';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">09 · Quality Assurance &amp; Validation</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          Testing and Reliability
        </h2>
        <p className="mt-0.5 text-[20px] font-medium text-[#7BE7FF]">
          We tested more than the interface.
        </p>
      </div>

      {/* Replay Controls */}
      <div className="absolute top-12 right-16 z-30 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setManualReplay((n) => n + 1)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#7BE7FF]/55 bg-[#1B2440] px-4 py-2 text-sm font-semibold text-[#F4F7FB] hover:bg-[#4F8CFF]/25 cursor-pointer whitespace-nowrap"
        >
          <Play className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
          Run Verification
        </button>
        <button
          type="button"
          onClick={() => setMatrixReplay((n) => n + 1)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#4F8CFF]/40 bg-[#151C2F] px-4 py-2 text-sm font-semibold text-[#AEB9CC] hover:text-[#F4F7FB] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4 text-[#4F8CFF]" aria-hidden="true" />
          Replay 18/18
        </button>
      </div>

      {/* UPPER SECTION: Manual Content Verification Lab (Side-by-Side Answer vs Source) */}
      <div
        key={`manual-${manualReplay}`}
        className="absolute top-[208px] left-16 right-16 z-20 grid grid-cols-[1fr_100px_1fr] items-center gap-4"
      >
        {/* Left: Illustrative AI Answer */}
        <div className="rounded-2xl border border-[#4F8CFF]/35 bg-[#151C2F]/94 p-6 h-[335px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[#7BE7FF]">MANUAL CHECK · ILLUSTRATIVE AI ANSWER</span>
              <span className="text-[#AEB9CC]">Illustrative verification scenario</span>
            </div>

            <div className="mt-4 space-y-3.5">
              {/* Line 1: Verified Match */}
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{
                  borderColor: showVerifyLine ? 'rgba(52,211,153,0.7)' : 'rgba(79,140,255,0.2)',
                  backgroundColor: showVerifyLine ? 'rgba(52,211,153,0.09)' : 'rgba(11,16,32,0.7)',
                }}
                transition={{ duration: 0.45 }}
                className="flex items-start justify-between gap-3 rounded-xl border p-3.5"
              >
                <div className="text-[16px] text-[#F4F7FB]">
                  “Core mandatory subjects are listed in Section 2 of the programme.”
                </div>
                {showVerifyLine && (
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#34D399]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Verified
                  </span>
                )}
              </motion.div>

              {/* Line 2: Incomplete statement caught in amber -> corrected */}
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{
                  borderColor: showGapCorrected
                    ? 'rgba(245,184,65,0.75)'
                    : 'rgba(79,140,255,0.2)',
                  backgroundColor: showGapCorrected
                    ? 'rgba(245,184,65,0.1)'
                    : 'rgba(11,16,32,0.7)',
                }}
                transition={{ duration: 0.5 }}
                className="rounded-xl border p-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-[16px] text-[#F4F7FB]">
                    {showGapCorrected
                      ? 'Corrected: Includes elective tracks and updated credit prerequisites from Appendix B.'
                      : '“Only two elective courses are mentioned in the syllabus.”'}
                  </div>
                  {showGapCorrected && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#F5B841]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      Gap fixed
                    </span>
                  )}
                </div>
                {showGapCorrected && (
                  <div className="mt-1.5 text-xs text-[#F5B841]">
                    Incomplete draft caught against source document and expanded via human QA review.
                  </div>
                )}
              </motion.div>
            </div>
          </div>
          <div className="text-xs text-[#AEB9CC]">
            Human review checks completeness and factual alignment with source text.
          </div>
        </div>

        {/* Center Comparison Connector */}
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div
            className={`h-12 w-12 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-colors ${
              showGapCorrected
                ? 'border-[#F5B841] bg-[#F5B841]/15 text-[#F5B841]'
                : showVerifyLine
                  ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
                  : 'border-[#4F8CFF]/40 bg-[#151C2F] text-[#7BE7FF]'
            }`}
          >
            QA
          </div>
          <div className="text-[11px] font-mono text-[#AEB9CC]">COMPARE</div>
        </div>

        {/* Right: Original Source Document */}
        <div className="rounded-2xl border border-[#7BE7FF]/40 bg-[#151C2F]/94 p-6 h-[335px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#7BE7FF]">ORIGINAL SOURCE DOCUMENT</span>
              <span className="text-[#AEB9CC]">Academic Programme · PDF</span>
            </div>

            <div className="mt-4 space-y-3">
              <div
                className={`rounded-xl border p-3.5 transition-colors ${
                  showVerifyLine
                    ? 'border-[#34D399]/70 bg-[#34D399]/10'
                    : 'border-[#4F8CFF]/20 bg-[#0B1020]/70'
                }`}
              >
                <div className="font-mono text-xs text-[#34D399]">Section 2 · Core Subjects</div>
                <div className="mt-1 text-sm text-[#F4F7FB]">
                  Official list of mandatory subjects and semester sequence matches statement #1.
                </div>
              </div>

              <div
                className={`rounded-xl border p-3.5 transition-colors ${
                  showGapCorrected
                    ? 'border-[#F5B841]/75 bg-[#F5B841]/10'
                    : 'border-[#4F8CFF]/20 bg-[#0B1020]/70'
                }`}
              >
                <div className="font-mono text-xs text-[#F5B841]">Appendix B · Electives &amp; Credits</div>
                <div className="mt-1 text-sm text-[#F4F7FB]">
                  Additional elective tracks and prerequisite rules missed in the first partial answer.
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#AEB9CC]">
            Browser UI automated validation was not completed — reported honestly as pending.
          </div>
        </div>
      </div>

      {/* LOWER SECTION: Andrii Character + Documented Automated Live API Metrics */}
      <div className="absolute bottom-[98px] left-16 right-16 z-20 flex items-end gap-8">
        {/* Andrii Vlasenko Foreground */}
        <div className="shrink-0 pl-2">
          <TeamCharacter
            character="andrii"
            pose={andriiPose}
            facing="right"
            scale={0.86}
            showRole
            customRole="QA Engineer"
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Documented Automated API Test Results (Stage 3+) */}
        <motion.div
          key={`matrix-${matrixReplay}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showApiMatrix ? 1 : 0.18, y: showApiMatrix ? 0 : 20 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
          className="flex-1 rounded-2xl border border-[#4F8CFF]/35 bg-[#151C2F]/94 p-6"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs font-mono text-[#7BE7FF]">
                DOCUMENTED AUTOMATED VALIDATION · DEC 9, 2026
              </div>
              <div className="mt-2 flex items-baseline gap-4">
                <span className="font-mono text-[52px] font-extrabold leading-none text-[#34D399] tabular-nums">
                  18/18
                </span>
                <div>
                  <div className="text-xl font-bold text-[#F4F7FB]">
                    Successful live API scenarios
                  </div>
                  <div className="mt-0.5 text-xs text-[#F5B841]">
                    API completion (0 streaming errors), not a guarantee of answer accuracy.
                  </div>
                </div>
              </div>
            </div>

            {/* 18-cell animated test indicator matrix */}
            <div className="grid grid-cols-6 gap-2 pt-2" aria-label="18 completed API scenario indicators">
              {Array.from({ length: 18 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.5, opacity: 0.2 }}
                  animate={{
                    scale: showApiMatrix ? 1 : 0.5,
                    opacity: showApiMatrix ? 1 : 0.2,
                  }}
                  transition={{
                    duration: reducedMotion ? 0.05 : 0.22,
                    delay: showApiMatrix ? i * 0.045 : 0,
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[#34D399]/60 bg-[#34D399]/18 font-mono text-[11px] font-semibold text-[#34D399] tabular-nums"
                >
                  {i + 1}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Supported Scope & Measured Timing Metrics (Stage 4+) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showScopeMetrics ? 1 : 0.18, y: showScopeMetrics ? 0 : 20 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
          className="w-[540px] rounded-2xl border border-[#4F8CFF]/30 bg-[#151C2F]/94 p-6"
        >
          <div className="grid grid-cols-2 gap-5">
            <div>
              <div className="font-mono text-[38px] font-extrabold leading-none text-[#7BE7FF] tabular-nums">
                4
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#F4F7FB]">
                Supported file formats
              </div>
              <div className="text-xs font-mono text-[#AEB9CC]">PDF · DOCX · XLSX · TXT</div>
            </div>
            <div>
              <div className="font-mono text-[38px] font-extrabold leading-none text-[#4F8CFF] tabular-nums">
                2
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#F4F7FB]">
                Demonstrated question languages
              </div>
              <div className="text-xs font-mono text-[#AEB9CC]">English · Ukrainian</div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#4F8CFF]/20 pt-3.5 text-xs">
            <div>
              <span className="font-mono text-base font-bold text-[#F4F7FB] tabular-nums">6.98 s</span>{' '}
              <span className="text-[#AEB9CC]">median cold response</span>
            </div>
            <span aria-hidden="true" className="text-[#4F8CFF]">·</span>
            <div>
              <span className="font-mono text-base font-bold text-[#7BE7FF] tabular-nums">0.638 s</span>{' '}
              <span className="text-[#AEB9CC]">one cached response</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stage 5 — Human Responsibility Conclusion */}
      <motion.div
        className="absolute bottom-[48px] inset-x-0 z-30 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showClosing ? 1 : 0, y: showClosing ? 0 : 10 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[24px] font-bold tracking-tight text-[#F4F7FB]">
          Check the answer. <span className="text-[#34D399]">Verify the source.</span>
        </p>
      </motion.div>
    </div>
  );
};
