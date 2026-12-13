import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Compass, Building2, FileText } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { AcademicDocument, type DocFormat } from '../components/visuals/DocumentObjects';
import { DataConnection } from '../components/visuals/DataPacket';
import type { SlideProps } from './types';

const DOCS_CONVERGING: Array<{
  id: string;
  format: DocFormat;
  title: string;
  scatteredX: number;
  scatteredY: number;
  scatteredRotate: number;
  organizedX: number;
  organizedY: number;
}> = [
  { id: 'c-pdf', format: 'PDF', title: 'Academic Programme', scatteredX: 110, scatteredY: 220, scatteredRotate: -9, organizedX: 130, organizedY: 265 },
  { id: 'c-docx', format: 'DOCX', title: 'Subject Catalog', scatteredX: 390, scatteredY: 420, scatteredRotate: 8, organizedX: 130, organizedY: 430 },
  { id: 'c-xlsx', format: 'XLSX', title: 'Curriculum Matrix', scatteredX: 170, scatteredY: 625, scatteredRotate: -6, organizedX: 130, organizedY: 595 },
  { id: 'c-txt', format: 'TXT', title: 'Department Notes', scatteredX: 435, scatteredY: 235, scatteredRotate: 11, organizedX: 350, organizedY: 350 },
];

const AUDIENCES = [
  {
    id: 'students',
    label: 'Students',
    action: 'Find subjects and study requirements inside course files.',
    sampleQ: 'What subjects are available?',
    Icon: GraduationCap,
  },
  {
    id: 'applicants',
    label: 'Applicants',
    action: 'Explore available academic programmes and specialities.',
    sampleQ: 'What specialities can I choose?',
    Icon: Compass,
  },
  {
    id: 'staff',
    label: 'Department Staff',
    action: 'Locate department document details without manual lookup.',
    sampleQ: 'Where is the programme update documented?',
    Icon: Building2,
  },
] as const;

export const Slide03Solution: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [activeAudience, setActiveAudience] = useState<string>('applicants');

  const isOrganized = stage >= 1;
  const showAnswer = stage >= 2;
  const showAudiences = stage >= 3;
  const showClosing = stage >= 4;

  const selectedAudienceObj = AUDIENCES.find((a) => a.id === activeAudience) ?? AUDIENCES[1];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-12 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">03 · Our Solution</div>
        <h2 className="mt-1.5 text-[46px] font-bold tracking-tight text-[#F4F7FB]">
          Our Solution
        </h2>
        <p className="mt-1 text-[22px] font-medium text-[#7BE7FF]">
          One place for academic answers.
        </p>
      </div>

      {/* Concise Solution Pillars (top-right) */}
      <motion.div
        className="absolute top-14 right-16 z-30 flex items-center gap-8 text-[17px] font-medium text-[#AEB9CC]"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOrganized ? 1 : 0.35 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-[#F4F7FB]">Search across real documents.</span>
        <span aria-hidden="true" className="text-[#4F8CFF]">·</span>
        <span className="text-[#F4F7FB]">Clear responses with sources.</span>
      </motion.div>

      {/* SVG Flow Connections */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {/* Organized knowledge collection to Core */}
        {isOrganized && (
          <g>
            <DataConnection d="M 330 330 C 520 330, 625 430, 745 455" delay={0.05} reducedMotion={reducedMotion} />
            <DataConnection d="M 330 495 C 510 495, 625 478, 745 478" delay={0.15} reducedMotion={reducedMotion} />
            <DataConnection d="M 330 660 C 520 660, 625 520, 745 505" delay={0.25} reducedMotion={reducedMotion} />
            <DataConnection d="M 545 415 C 625 415, 680 445, 745 462" delay={0.2} reducedMotion={reducedMotion} />
          </g>
        )}

        {/* Core to Conceptual Answer Space */}
        {showAnswer && (
          <DataConnection
            d="M 1015 475 L 1220 475"
            color="#7BE7FF"
            packetColor="#F4F7FB"
            duration={1.8}
            strokeWidth={2.8}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Blue centralization wave on Stage 0 */}
        {stage === 0 && !reducedMotion && (
          <motion.circle
            cx="880"
            cy="475"
            r={90}
            fill="none"
            stroke="#4F8CFF"
            strokeWidth="1.8"
            style={{ transformOrigin: '880px 475px' }}
            initial={{ scale: 0.6, opacity: 0.75 }}
            animate={{ scale: 6.0, opacity: 0 }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </svg>

      {/* Left Zone: Scattered Documents Organizing into One Knowledge Shelf */}
      <motion.div
        className="absolute left-[105px] top-[232px] z-10 h-[515px] w-[460px] rounded-2xl border border-[#4F8CFF]/28 bg-[#151C2F]/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOrganized ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="px-5 pt-3.5 text-xs font-mono tracking-wider text-[#7BE7FF]/85">
          ORGANIZED KNOWLEDGE COLLECTION
        </div>
      </motion.div>

      {DOCS_CONVERGING.map((doc, idx) => (
        <motion.div
          key={doc.id}
          className="absolute z-20"
          initial={{
            left: doc.scatteredX,
            top: doc.scatteredY,
            rotate: doc.scatteredRotate,
          }}
          animate={{
            left: isOrganized ? doc.organizedX : doc.scatteredX,
            top: isOrganized ? doc.organizedY : doc.scatteredY,
            rotate: isOrganized ? 0 : doc.scatteredRotate,
          }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.9,
            delay: idx * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <AcademicDocument
            format={doc.format}
            title={doc.title}
            size="md"
            highlighted={showAnswer && (idx === 0 || idx === 2)}
          />
        </motion.div>
      ))}

      {/* Central Kafedra.AI Core */}
      <motion.div
        className="absolute left-[755px] top-[350px] z-20"
        initial={{ scale: 0.85, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <AiCore
          size={250}
          mode={showAnswer ? 'pulsing' : 'activating'}
          label="Kafedra.AI"
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Right Zone: Symbolic Question & Grounded Answer Visualization */}
      <motion.div
        className="absolute right-[105px] top-[250px] z-20 w-[570px] space-y-5"
        initial={{ opacity: 0, x: 36 }}
        animate={{ opacity: showAnswer ? 1 : 0, x: showAnswer ? 0 : 36 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Symbolic incoming user question */}
        <div className="rounded-2xl border border-[#4F8CFF]/35 bg-[#1B2440]/90 px-6 py-4">
          <div className="text-xs font-mono text-[#7BE7FF]">USER QUESTION</div>
          <div className="mt-1.5 text-[21px] font-semibold text-[#F4F7FB]">
            {showAudiences ? selectedAudienceObj.sampleQ : 'What specialities can I choose?'}
          </div>
        </div>

        {/* Symbolic source-grounded answer */}
        <div className="rounded-2xl border border-[#7BE7FF]/40 bg-[#151C2F]/95 p-6 shadow-xl">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-[#7BE7FF]">KAFEDRA.AI RESPONSE</span>
            <span className="text-[#AEB9CC]">Illustrative academic example</span>
          </div>
          <p className="mt-3 text-[18px] leading-relaxed text-[#F4F7FB]">
            {activeAudience === 'students' && showAudiences
              ? 'Available subjects and credit requirements are retrieved directly from the uploaded curriculum and syllabus files.'
              : activeAudience === 'staff' && showAudiences
                ? 'Relevant programme updates and department regulations are pulled from indexed documents with traceable file references.'
                : 'Available academic programmes and specialities are retrieved from the uploaded department documents — e.g., Computer Science and Software Engineering (illustrative example).'}
          </p>

          {/* Visible Source References */}
          <div className="mt-5 border-t border-[#4F8CFF]/20 pt-4">
            <div className="text-xs font-medium text-[#AEB9CC]">Referenced sources</div>
            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm text-[#7BE7FF]">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Academic Programme (PDF)
              </span>
              <span aria-hidden="true" className="text-[#4F8CFF]">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Curriculum Matrix (XLSX)
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Zone: Target Audiences (Stage 3+) */}
      <motion.div
        className="absolute bottom-[120px] inset-x-16 z-30"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: showAudiences ? 1 : 0, y: showAudiences ? 0 : 24 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.65 }}
      >
        <div className="mx-auto grid max-w-[1520px] grid-cols-3 gap-6">
          {AUDIENCES.map(({ id, label, action, Icon }) => {
            const isSelected = activeAudience === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveAudience(id)}
                className={`flex items-start gap-4 rounded-2xl border px-6 py-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#7BE7FF] bg-[#1B2440]/95 shadow-lg'
                    : 'border-[#4F8CFF]/22 bg-[#151C2F]/80 hover:border-[#4F8CFF]/55'
                }`}
              >
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4F8CFF]/15 text-[#7BE7FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[19px] font-bold text-[#F4F7FB]">{label}</div>
                  <p className="mt-1 text-sm leading-snug text-[#AEB9CC]">{action}</p>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Closing statement (Stage 4) */}
      <motion.div
        className="absolute bottom-[58px] inset-x-0 z-30 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showClosing ? 1 : 0, y: showClosing ? 0 : 10 }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-[22px] font-semibold tracking-tight text-[#7BE7FF]">
          From scattered files to one smart assistant.
        </p>
      </motion.div>
    </div>
  );
};
