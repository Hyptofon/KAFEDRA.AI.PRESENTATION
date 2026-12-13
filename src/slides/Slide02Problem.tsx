import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AcademicDocument, type DocFormat } from '../components/visuals/DocumentObjects';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

interface ScatteredDocSpec {
  id: string;
  format: DocFormat;
  title: string;
  subtitle: string;
  minStage: number;
  x: number;
  y: number;
  rotate: number;
  cluster: 'subjects' | 'specialities' | 'programme';
}

const SCATTERED_DOCS: ScatteredDocSpec[] = [
  { id: 'pdf-1', format: 'PDF', title: 'Academic Programme', subtitle: '48 pages', minStage: 0, x: 540, y: 405, rotate: -4, cluster: 'programme' },
  { id: 'pdf-2', format: 'PDF', title: 'Appendix — Page 19', subtitle: 'Scanned', minStage: 1, x: 840, y: 310, rotate: 6, cluster: 'subjects' },
  { id: 'docx-1', format: 'DOCX', title: 'Subject Catalog', subtitle: 'Draft v3', minStage: 1, x: 1120, y: 465, rotate: -7, cluster: 'subjects' },
  { id: 'xlsx-1', format: 'XLSX', title: 'Curriculum Matrix', subtitle: '12 sheets', minStage: 1, x: 1410, y: 315, rotate: 5, cluster: 'specialities' },
  { id: 'txt-1', format: 'TXT', title: 'Department Memo', subtitle: 'Notes', minStage: 2, x: 690, y: 635, rotate: 8, cluster: 'programme' },
  { id: 'docx-2', format: 'DOCX', title: 'Speciality Guide', subtitle: 'Updated', minStage: 2, x: 1290, y: 655, rotate: -5, cluster: 'specialities' },
  { id: 'pdf-3', format: 'PDF', title: 'Electives List', subtitle: 'Multi-page', minStage: 2, x: 1580, y: 545, rotate: 9, cluster: 'subjects' },
];

const MAIN_QUESTIONS: Array<{
  id: 'subjects' | 'specialities' | 'programme';
  text: string;
  minStage: number;
  x: number;
  y: number;
}> = [
  { id: 'subjects', text: 'What subjects are available?', minStage: 0, x: 645, y: 150 },
  { id: 'specialities', text: 'What specialities can I choose?', minStage: 3, x: 1085, y: 132 },
  { id: 'programme', text: 'Where can I find the official programme?', minStage: 3, x: 1515, y: 172 },
];

const ECHO_QUESTIONS = [
  { text: 'Which electives are open?', x: 745, y: 248 },
  { text: 'Same question again...', x: 1215, y: 242 },
  { text: 'Which PDF is current?', x: 1595, y: 264 },
];

export const Slide02Problem: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedCluster, setSelectedCluster] = useState<'subjects' | 'specialities' | 'programme' | null>(null);

  const isOverload = stage >= 3;
  const isRealization = stage >= 4;

  const nazariiPose =
    stage === 0
      ? 'inspecting'
      : stage === 1
        ? 'searching'
        : stage === 2
          ? 'reaching'
          : stage === 3
            ? 'searching'
            : 'idle';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Top left slide heading */}
      <div className="absolute top-12 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">02 · The Problem</div>
        <h2 className="mt-1.5 text-[46px] font-bold tracking-tight text-[#F4F7FB]">
          The Problem
        </h2>
      </div>

      {/* Stage 2–3 key problem statements along left column */}
      <div className="absolute top-[252px] left-16 z-30 w-[332px] space-y-4">
        {[
          { text: 'Information is scattered.', min: 1 },
          { text: 'Documents are hard to search.', min: 2 },
          { text: 'The same questions are asked again and again.', min: 3 },
        ].map((item) => (
          <motion.div
            key={item.text}
            initial={{ opacity: 0, x: -20 }}
            animate={{
              opacity: stage >= item.min ? (isRealization ? 0.55 : 1) : 0,
              x: stage >= item.min ? 0 : -20,
            }}
            transition={{ duration: reducedMotion ? 0.1 : 0.45 }}
            className="rounded-xl border border-[#4F8CFF]/20 bg-[#151C2F]/80 px-5 py-3.5 text-[18px] font-medium text-[#F4F7FB]"
          >
            {item.text}
          </motion.div>
        ))}
      </div>

      {/* Student Questions Upper Band */}
      {MAIN_QUESTIONS.map((q) => {
        const visible = stage >= q.minStage;
        const isSelected = selectedCluster === q.id;
        return (
          <motion.button
            key={q.id}
            type="button"
            onClick={() => setSelectedCluster(isSelected ? null : q.id)}
            aria-label={`Highlight search area for: ${q.text}`}
            className="absolute z-30 -translate-x-1/2 rounded-2xl border px-6 py-3.5 text-left text-[19px] font-semibold transition-colors cursor-pointer"
            style={{
              left: q.x,
              top: q.y,
              backgroundColor: isSelected ? '#1B2440' : 'rgba(21,28,47,0.92)',
              borderColor: isSelected ? '#7BE7FF' : 'rgba(79,140,255,0.38)',
              color: '#F4F7FB',
              boxShadow: isSelected ? '0 0 26px rgba(123,231,255,0.22)' : '0 10px 26px rgba(5,9,20,0.45)',
            }}
            initial={{ opacity: 0, y: -16, scale: 0.9 }}
            animate={{
              opacity: visible ? (isRealization ? 0.35 : 1) : 0,
              y: visible ? 0 : -16,
              scale: visible ? 1 : 0.9,
            }}
            transition={{ duration: reducedMotion ? 0.1 : 0.55 }}
          >
            “{q.text}”
          </motion.button>
        );
      })}

      {/* Background repeated smaller question echoes (Stage 3) */}
      {isOverload &&
        ECHO_QUESTIONS.map((eq, i) => (
          <motion.div
            key={eq.text}
            aria-hidden="true"
            className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-xl border border-[#F5B841]/25 bg-[#151C2F]/55 px-4 py-2 text-sm text-[#AEB9CC]"
            style={{ left: eq.x, top: eq.y }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: isRealization ? 0.18 : 0.62, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            {eq.text}
          </motion.div>
        ))}

      {/* Subtle fragmentation vectors connecting Nazarii to scattered docs */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {SCATTERED_DOCS.filter((d) => stage >= d.minStage).map((doc) => {
          const isMatch = selectedCluster === doc.cluster || selectedDocId === doc.id;
          return (
            <motion.line
              key={`ray-${doc.id}`}
              x1="310"
              y1="715"
              x2={doc.x + 85}
              y2={doc.y + 70}
              stroke={isMatch ? '#7BE7FF' : '#4F8CFF'}
              strokeWidth={isMatch ? 2 : 1.2}
              strokeDasharray="6 8"
              initial={{ opacity: 0 }}
              animate={{ opacity: isRealization ? 0.12 : isMatch ? 0.72 : 0.25 }}
              transition={{ duration: 0.4 }}
            />
          );
        })}
      </svg>

      {/* Scattered Academic Document Objects */}
      {SCATTERED_DOCS.map((doc, idx) => {
        const visible = stage >= doc.minStage;
        const isHighlighted =
          selectedDocId === doc.id || (selectedCluster !== null && selectedCluster === doc.cluster);
        const driftOffset = !reducedMotion && stage >= 2 && !isRealization ? (idx % 2 === 0 ? -7 : 7) : 0;

        return (
          <motion.div
            key={doc.id}
            className="absolute z-20"
            style={{ left: doc.x, top: doc.y }}
            initial={{ opacity: 0, scale: 0.75, rotate: doc.rotate * 1.4 }}
            animate={{
              opacity: visible ? (isRealization ? 0.36 : 1) : 0,
              scale: visible ? (selectedDocId === doc.id ? 1.08 : 1) : 0.75,
              rotate: visible ? doc.rotate : 0,
              y: driftOffset,
            }}
            transition={{
              duration: reducedMotion ? 0.12 : 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <AcademicDocument
              format={doc.format}
              title={doc.title}
              subtitle={doc.subtitle}
              size="md"
              highlighted={isHighlighted}
              interactive={!isRealization}
              onClick={() => setSelectedDocId(selectedDocId === doc.id ? null : doc.id)}
            />
          </motion.div>
        );
      })}

      {/* Nazarii Voitiuk as a student searching scattered files */}
      <motion.div
        className="absolute bottom-[98px] z-30"
        initial={{ left: 210, opacity: 0 }}
        animate={{
          left: stage === 1 ? 265 : stage === 2 ? 235 : 210,
          opacity: isRealization ? 0.45 : 1,
        }}
        transition={{ duration: reducedMotion ? 0.12 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <TeamCharacter
          character="nazarii"
          pose={nazariiPose}
          facing="right"
          scale={1.08}
          showRole
          customRole="Searching academic files"
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Stage 4 — Focused Conclusion Overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isRealization ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.65 }}
        style={{
          background: isRealization
            ? 'radial-gradient(65% 65% at 50% 50%, rgba(11,16,32,0.88) 0%, rgba(11,16,32,0.45) 75%, rgba(11,16,32,0.15) 100%)'
            : 'none',
        }}
      >
        <motion.div
          initial={{ y: 24, scale: 0.96 }}
          animate={{ y: isRealization ? 0 : 24, scale: isRealization ? 1 : 0.96 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h3 className="text-[64px] font-extrabold leading-[1.08] tracking-tight text-[#F4F7FB]">
            Too many documents.
            <br />
            <span className="text-[#7BE7FF]">Too little clarity.</span>
          </h3>
          <p className="mt-6 text-[28px] font-medium text-[#AEB9CC]">
            Students need answers, not document hunting.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};
