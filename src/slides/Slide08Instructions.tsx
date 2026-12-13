import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { DataConnection } from '../components/visuals/DataPacket';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

const RULES = [
  { id: 0, text: 'Use the uploaded documents.', effect: 'Connects generation strictly to retrieved document context.' },
  { id: 1, text: 'Stay relevant to the question.', effect: 'Filters out unrelated material from the response.' },
  { id: 2, text: 'Give clear answers.', effect: 'Structures information in concise, readable language.' },
  { id: 3, text: 'Do not invent missing information.', effect: 'Discourages filling gaps with unverified assumptions.' },
  { id: 4, text: 'Show available sources.', effect: 'Attaches document references so users can verify facts.' },
  { id: 5, text: 'Admit when information is missing.', effect: 'Triggers a clear fallback when evidence is absent.' },
];

export const Slide08Instructions: React.FC<SlideProps> = ({ stage, reducedMotion, replayNonce }) => {
  const [selectedRule, setSelectedRule] = useState<number>(0);
  const [scenario, setScenario] = useState<'available' | 'missing'>('available');
  const [manualOverride, setManualOverride] = useState<boolean>(false);

  useEffect(() => {
    setManualOverride(false);
    setScenario('available');
  }, [replayNonce]);

  useEffect(() => {
    if (manualOverride) return;
    if (stage >= 3) {
      setScenario('missing');
    } else if (stage >= 2) {
      setScenario('available');
    }
  }, [stage, manualOverride]);

  const rulesActivated = stage >= 1;
  const showFormation = stage >= 2 || manualOverride;
  const isMissing = scenario === 'missing';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">08 · System Behavior &amp; Grounding</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          AI Instructions
        </h2>
        <p className="mt-0.5 text-[20px] font-medium text-[#7BE7FF]">
          Good AI needs good instructions.
        </p>
      </div>

      {/* Scenario Switcher (Top Right) */}
      <div className="absolute top-12 right-16 z-30 flex items-center gap-2 rounded-xl border border-[#4F8CFF]/30 bg-[#151C2F] p-1">
        <button
          type="button"
          onClick={() => {
            setManualOverride(true);
            setScenario('available');
          }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            scenario === 'available'
              ? 'bg-[#4F8CFF] text-[#0B1020]'
              : 'text-[#AEB9CC] hover:text-[#F4F7FB]'
          }`}
        >
          Evidence available
        </button>
        <button
          type="button"
          onClick={() => {
            setManualOverride(true);
            setScenario('missing');
          }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            scenario === 'missing'
              ? 'bg-[#F5B841] text-[#0B1020]'
              : 'text-[#AEB9CC] hover:text-[#F4F7FB]'
          }`}
        >
          Evidence missing
        </button>
      </div>

      {/* SVG Converging Inputs into AI Core -> Output */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {/* Rules Panel -> Core Instruction Shield */}
        {rulesActivated && (
          <DataConnection
            d="M 655 510 L 825 510"
            color="#4F8CFF"
            packetColor="#7BE7FF"
            strokeWidth={2.5}
            reducedMotion={reducedMotion}
          />
        )}
        {/* User Question -> Core */}
        {showFormation && (
          <DataConnection
            d="M 960 282 L 960 368"
            color="#7BE7FF"
            packetColor="#F4F7FB"
            reducedMotion={reducedMotion}
          />
        )}
        {/* Retrieved Evidence -> Core */}
        {showFormation && (
          <DataConnection
            d="M 960 742 L 960 652"
            color={isMissing ? '#F5B841' : '#34D399'}
            packetColor={isMissing ? '#F5B841' : '#7BE7FF'}
            dashed={isMissing}
            reducedMotion={reducedMotion}
          />
        )}
        {/* Core -> Grounded Answer / Fallback */}
        {showFormation && (
          <DataConnection
            d="M 1095 510 L 1265 510"
            color={isMissing ? '#F5B841' : '#7BE7FF'}
            packetColor="#F4F7FB"
            strokeWidth={2.6}
            reducedMotion={reducedMotion}
          />
        )}
      </svg>

      {/* Left Zone: Nazarii + Kafedra.AI Rules Control Panel */}
      <div className="absolute left-16 top-[200px] z-20 w-[590px] rounded-2xl border border-[#4F8CFF]/35 bg-[#151C2F]/92 p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-lg font-bold text-[#F4F7FB]">
            <ShieldCheck className="h-5 w-5 text-[#7BE7FF]" aria-hidden="true" />
            Kafedra.AI Rules
          </span>
          <span className="font-mono text-xs text-[#7BE7FF]">
            {rulesActivated ? '6 / 6 Active' : 'Preparing rules'}
          </span>
        </div>

        <div className="mt-3.5 space-y-2">
          {RULES.map((rule, idx) => {
            const isSelected = selectedRule === idx;
            return (
              <button
                key={rule.id}
                type="button"
                onClick={() => setSelectedRule(idx)}
                className={`w-full rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#7BE7FF] bg-[#1B2440]'
                    : rulesActivated
                      ? 'border-[#4F8CFF]/30 bg-[#0B1020]/75 hover:border-[#4F8CFF]/60'
                      : 'border-[#4F8CFF]/15 bg-[#0B1020]/45 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-semibold text-[#F4F7FB]">{rule.text}</span>
                  <span className="font-mono text-xs text-[#7BE7FF]">
                    {rulesActivated ? 'ON' : '—'}
                  </span>
                </div>
                {isSelected && (
                  <div className="mt-1 text-xs text-[#AEB9CC]">{rule.effect}</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Nazarii Voitiuk configuring rules (anchored beneath panel with full label) */}
      <div className="absolute bottom-[68px] left-[250px] z-30">
        <TeamCharacter
          character="nazarii"
          pose={rulesActivated ? 'configuring' : 'idle'}
          facing="right"
          scale={0.78}
          showRole
          customRole="AI Behavior & System Rules"
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Center Column: 3 Converging Inputs (Question -> Core with Instruction Ring <- Evidence) */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: showFormation ? 1 : 0.35, y: showFormation ? 0 : -16 }}
        className="absolute left-1/2 top-[190px] z-20 -translate-x-1/2 w-[360px] rounded-xl border border-[#4F8CFF]/40 bg-[#1B2440]/95 px-5 py-3.5 text-center"
      >
        <div className="text-[11px] font-mono text-[#7BE7FF]">INPUT 1 · USER QUESTION</div>
        <div className="mt-1 text-base font-semibold text-[#F4F7FB]">
          {isMissing
            ? 'What is the cafeteria menu tomorrow?'
            : 'Which subjects are in semester 1?'}
        </div>
      </motion.div>

      <div className="absolute left-1/2 top-[375px] z-20 -translate-x-1/2">
        <AiCore
          size={265}
          mode="instructed"
          activeRulesCount={rulesActivated ? 6 : 1}
          label="AI Instructions Layer"
          reducedMotion={reducedMotion}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: showFormation ? 1 : 0.35, y: showFormation ? 0 : 16 }}
        className={`absolute left-1/2 top-[742px] z-20 -translate-x-1/2 w-[380px] rounded-xl border px-5 py-4 ${
          isMissing
            ? 'border-dashed border-[#F5B841]/70 bg-[#151C2F]/90'
            : 'border-[#34D399]/55 bg-[#151C2F]/95'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className={isMissing ? 'text-[#F5B841]' : 'text-[#34D399]'}>
            INPUT 2 · RETRIEVED EVIDENCE
          </span>
          <span className="text-[#AEB9CC]">{isMissing ? '0 matches' : '2 chunks'}</span>
        </div>
        <div className="mt-1.5 text-sm text-[#F4F7FB]">
          {isMissing
            ? 'No matching academic documents found in PostgreSQL knowledge base.'
            : 'Academic Programme (PDF, p. 14) + Curriculum Matrix (XLSX) retrieved.'}
        </div>
      </motion.div>

      {/* Right Zone: Illustrative Output Panel */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: showFormation ? 1 : 0.25, x: showFormation ? 0 : 24 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.55 }}
        className={`absolute right-16 top-[310px] z-20 w-[585px] rounded-2xl border p-7 shadow-2xl ${
          isMissing
            ? 'border-[#F5B841]/75 bg-[#151C2F]/96'
            : 'border-[#7BE7FF]/60 bg-[#151C2F]/96'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold">
            {isMissing ? (
              <>
                <AlertTriangle className="h-4 w-4 text-[#F5B841]" aria-hidden="true" />
                <span className="text-[#F5B841]">MISSING EVIDENCE SCENARIO</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                <span className="text-[#34D399]">GROUNDED RESPONSE SCENARIO</span>
              </>
            )}
          </span>
          <span className="text-xs text-[#AEB9CC]">Illustrative intended behavior</span>
        </div>

        <div className="mt-5 rounded-xl border border-[#4F8CFF]/25 bg-[#0B1020] p-5">
          {isMissing ? (
            <p className="text-[22px] font-semibold leading-relaxed text-[#F5B841]">
              “I could not find this information in the available documents.”
            </p>
          ) : (
            <p className="text-[20px] leading-relaxed text-[#F4F7FB]">
              According to the uploaded academic programme, core first-semester subjects include
              programming fundamentals, discrete mathematics, and computer systems (illustrative example).
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#4F8CFF]/20 pt-4">
          {isMissing ? (
            <p className="text-sm text-[#AEB9CC]">
              Intended system behavior: decline to guess when documents lack evidence. Human review remains necessary because AI models are not infallible.
            </p>
          ) : (
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 font-mono text-[#7BE7FF]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Source: Academic Programme (PDF · p. 14)
              </span>
              <span className="text-xs text-[#AEB9CC]">Grounded in context</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Bottom Takeaway */}
      <div className="absolute bottom-[68px] right-16 z-30 text-right">
        <p className="text-[26px] font-bold tracking-tight text-[#7BE7FF]">
          Grounded answers, not random guesses.
        </p>
      </div>
    </div>
  );
};
