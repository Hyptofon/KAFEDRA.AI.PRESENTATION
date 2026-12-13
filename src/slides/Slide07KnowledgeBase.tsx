import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, UploadCloud, ScanText, Layers, Database, Search, Link2 } from 'lucide-react';
import { AcademicDocument, type DocFormat } from '../components/visuals/DocumentObjects';
import { DataConnection } from '../components/visuals/DataPacket';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

const FORMATS: DocFormat[] = ['PDF', 'DOCX', 'XLSX', 'TXT'];

const PIPELINE_STEPS = [
  { key: 'upload', label: 'Upload', minStage: 1, Icon: UploadCloud },
  { key: 'extract', label: 'Extract', minStage: 2, Icon: ScanText },
  { key: 'chunk', label: 'Chunk', minStage: 3, Icon: Layers },
  { key: 'index', label: 'Index', minStage: 4, Icon: Database },
  { key: 'search', label: 'Search', minStage: 5, Icon: Search },
];

export const Slide07KnowledgeBase: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [selectedFormat, setSelectedFormat] = useState<DocFormat>('PDF');
  const [traceActive, setTraceActive] = useState(false);
  const [pipelineReplay, setPipelineReplay] = useState(0);

  const isUpload = stage >= 1;
  const isExtract = stage >= 2;
  const isChunk = stage >= 3;
  const isIndex = stage >= 4;
  const isSearch = stage >= 5;
  const isTrace = stage >= 6 || traceActive;

  const andriiPose =
    stage === 0 ? 'carrying' : stage === 1 ? 'uploading' : stage >= 6 ? 'checking' : 'inspecting';
  const nazariiPose = stage >= 3 && stage <= 4 ? 'configuring' : stage >= 5 ? 'connecting' : 'idle';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">07 · Document Processing Pipeline</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          Knowledge Base
        </h2>
        <p className="mt-0.5 text-[20px] font-medium text-[#7BE7FF]">
          From files to searchable knowledge.
        </p>
      </div>

      {/* Format Selector & Process Documents Control */}
      <div className="absolute top-12 right-16 z-30 flex items-center gap-4">
        <div className="flex items-center gap-1 rounded-xl border border-[#4F8CFF]/30 bg-[#151C2F] p-1">
          {FORMATS.map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setSelectedFormat(fmt)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedFormat === fmt
                  ? 'bg-[#4F8CFF] text-[#0B1020]'
                  : 'text-[#AEB9CC] hover:text-[#F4F7FB]'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setPipelineReplay((n) => n + 1);
            setTraceActive((t) => !t);
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-[#7BE7FF]/55 bg-[#1B2440] px-4 py-2 text-sm font-semibold text-[#F4F7FB] hover:bg-[#4F8CFF]/25 cursor-pointer whitespace-nowrap"
        >
          <Play className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
          Process Documents
        </button>
      </div>

      {/* Pipeline Stage Ribbon */}
      <div className="absolute top-[192px] inset-x-16 z-20 flex items-center justify-between px-4">
        <div className="font-mono text-sm text-[#AEB9CC]">PDF · DOCX · XLSX · TXT</div>
        <div className="flex items-center gap-3 text-sm font-semibold">
          {PIPELINE_STEPS.map(({ key, label, minStage, Icon }, idx) => {
            const active = stage >= minStage;
            return (
              <React.Fragment key={key}>
                <span
                  className={`inline-flex items-center gap-1.5 transition-colors ${
                    active ? 'text-[#7BE7FF]' : 'text-[#AEB9CC]/45'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </span>
                {idx < PIPELINE_STEPS.length - 1 && (
                  <span aria-hidden="true" className="text-[#4F8CFF]/50">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* SVG Pipeline Flow & Source Traceability Arc */}
      <svg
        key={`kb-svg-${pipelineReplay}`}
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {isUpload && (
          <DataConnection d="M 355 440 L 450 440" color="#4F8CFF" packetColor="#7BE7FF" reducedMotion={reducedMotion} />
        )}
        {isExtract && (
          <DataConnection d="M 730 440 L 815 440" color="#4F8CFF" packetColor="#7BE7FF" reducedMotion={reducedMotion} />
        )}
        {isChunk && (
          <DataConnection d="M 1110 440 L 1190 440" color="#4F8CFF" packetColor="#7BE7FF" reducedMotion={reducedMotion} />
        )}
        {isIndex && (
          <DataConnection d="M 1495 440 L 1565 440" color="#7BE7FF" packetColor="#34D399" reducedMotion={reducedMotion} />
        )}

        {/* Stage 6 — Source Traceability Beam from Retrieved Chunk back to Original Document! */}
        {isTrace && (
          <DataConnection
            d="M 1695 570 C 1695 720, 225 720, 225 565"
            color="#34D399"
            packetColor="#7BE7FF"
            strokeWidth={2.8}
            duration={2.6}
            reducedMotion={reducedMotion}
          />
        )}
      </svg>

      {/* STAGE COLUMNS */}
      {/* Column 1: Upload / Document Collection (Left) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`absolute left-[80px] top-[258px] z-20 w-[275px] h-[330px] rounded-2xl border p-4 transition-colors ${
          isUpload ? 'border-[#7BE7FF]/60 bg-[#151C2F]/92' : 'border-[#4F8CFF]/30 bg-[#151C2F]/75'
        }`}
      >
        <div className="flex items-center justify-between text-xs font-mono text-[#7BE7FF]">
          <span>1. UPLOAD</span>
          <span>4 formats</span>
        </div>
        <div className="mt-3 flex justify-center">
          <AcademicDocument
            format={selectedFormat}
            title={
              selectedFormat === 'PDF'
                ? 'Academic Programme'
                : selectedFormat === 'DOCX'
                  ? 'Subject Syllabus'
                  : selectedFormat === 'XLSX'
                    ? 'Curriculum Matrix'
                    : 'Department Notes'
            }
            subtitle={selectedFormat === 'PDF' ? 'Digital + Scan' : 'Structured'}
            size="md"
            highlighted={isUpload || isTrace}
          />
        </div>
        <div className="mt-3 text-center text-xs text-[#AEB9CC]">
          {isUpload ? 'File accepted into ingestion queue' : 'Andrii collects academic documents'}
        </div>
      </motion.div>

      {/* Column 2: Text Extraction & Selective OCR */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isExtract ? 1 : 0.22, y: isExtract ? 0 : 20 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute left-[450px] top-[258px] z-20 w-[280px] h-[330px] rounded-2xl border p-4 ${
          stage === 2 ? 'border-[#7BE7FF] bg-[#1B2440]/95 shadow-xl' : 'border-[#4F8CFF]/30 bg-[#151C2F]/90'
        }`}
      >
        <div className="text-xs font-mono text-[#7BE7FF]">2. TEXT EXTRACTION &amp; OCR</div>
        <div className="mt-3 space-y-2.5">
          {/* Digital page extraction */}
          <div className="rounded-xl border border-[#4F8CFF]/30 bg-[#0B1020] p-3">
            <div className="text-[11px] font-mono text-[#AEB9CC]">Digital PDF / Office Text</div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-4/5 rounded bg-[#F4F7FB]/45" />
              <div className="h-1.5 w-full rounded bg-[#AEB9CC]/25" />
            </div>
          </div>

          {/* Selective OCR for scanned page */}
          <div className="relative overflow-hidden rounded-xl border border-[#7BE7FF]/45 bg-[#0B1020] p-3">
            <div className="text-[11px] font-mono text-[#7BE7FF]">Selective OCR (Scanned Page)</div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded bg-[#7BE7FF]/60" />
              <div className="h-1.5 w-11/12 rounded bg-[#4F8CFF]/50" />
              <div className="h-1.5 w-2/3 rounded bg-[#7BE7FF]/45" />
            </div>
            {isExtract && !reducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-0.5 bg-[#7BE7FF]"
                initial={{ top: '18%' }}
                animate={{ top: ['18%', '88%', '18%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 0 10px #7BE7FF' }}
              />
            )}
          </div>
        </div>
        <div className="mt-3 text-xs text-[#AEB9CC]">
          OCR runs selectively when PDF pages are scanned images.
        </div>
      </motion.div>

      {/* Column 3: Structural Chunking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isChunk ? 1 : 0.22, y: isChunk ? 0 : 20 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute left-[815px] top-[258px] z-20 w-[295px] h-[330px] rounded-2xl border p-4 ${
          stage === 3 ? 'border-[#7BE7FF] bg-[#1B2440]/95 shadow-xl' : 'border-[#4F8CFF]/30 bg-[#151C2F]/90'
        }`}
      >
        <div className="text-xs font-mono text-[#7BE7FF]">3. STRUCTURAL CHUNKING</div>
        <div className="mt-3 space-y-2.5">
          <div className="rounded-lg border border-[#4F8CFF]/45 bg-[#0B1020] p-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#7BE7FF]">
              <span>Chunk A · Heading &amp; Section</span>
              <span>p. 12</span>
            </div>
            <div className="mt-1.5 h-1.5 w-5/6 rounded bg-[#F4F7FB]/35" />
          </div>

          <div className="rounded-lg border border-[#34D399]/45 bg-[#0B1020] p-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#34D399]">
              <span>Chunk B · Preserved Table</span>
              <span>p. 14</span>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-2 rounded-[2px] bg-[#34D399]/30" />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#4F8CFF]/30 bg-[#0B1020] p-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#AEB9CC]">
              <span>Chunk C · Programme Rules</span>
              <span>p. 15</span>
            </div>
            <div className="mt-1.5 h-1.5 w-3/4 rounded bg-[#AEB9CC]/30" />
          </div>
        </div>
      </motion.div>

      {/* Column 4: Indexing into PostgreSQL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isIndex ? 1 : 0.22, y: isIndex ? 0 : 20 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute left-[1190px] top-[258px] z-20 w-[305px] h-[330px] rounded-2xl border p-4 ${
          stage === 4 ? 'border-[#7BE7FF] bg-[#1B2440]/95 shadow-xl' : 'border-[#4F8CFF]/30 bg-[#151C2F]/90'
        }`}
      >
        <div className="text-xs font-mono text-[#7BE7FF]">4. INDEXING · POSTGRESQL</div>
        <div className="mt-3 rounded-xl border border-[#4F8CFF]/40 bg-[#0B1020] p-3.5 space-y-2.5">
          <div className="text-xs font-semibold text-[#F4F7FB]">Vector + Full-Text Storage</div>
          {[
            { id: 'Chunk A', match: true },
            { id: 'Chunk B', match: true },
            { id: 'Chunk C', match: false },
          ].map((row) => (
            <div
              key={row.id}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-mono transition-all ${
                isSearch && row.match
                  ? 'border-[#7BE7FF] bg-[#4F8CFF]/25 text-[#F4F7FB]'
                  : isSearch
                    ? 'border-[#4F8CFF]/15 bg-[#151C2F]/40 text-[#AEB9CC]/40'
                    : 'border-[#4F8CFF]/25 bg-[#151C2F] text-[#AEB9CC]'
              }`}
            >
              <span>{row.id}</span>
              <span className="text-[10px] text-[#7BE7FF]">pgvector + meta</span>
            </div>
          ))}
        </div>
        <div className="mt-3 text-xs text-[#AEB9CC]">
          Source file name and page metadata stay attached to every block.
        </div>
      </motion.div>

      {/* Column 5: Search & Source Traceability */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: isSearch ? 1 : 0.22, x: isSearch ? 0 : 20 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.5 }}
        className={`absolute left-[1565px] top-[258px] z-20 w-[275px] h-[330px] rounded-2xl border p-4 ${
          isSearch ? 'border-[#34D399]/70 bg-[#1B2440]/95 shadow-xl' : 'border-[#4F8CFF]/30 bg-[#151C2F]/90'
        }`}
      >
        <div className="text-xs font-mono text-[#34D399]">5. SEARCH &amp; TRACE</div>
        <div className="mt-3 rounded-lg border border-[#4F8CFF]/35 bg-[#0B1020] p-2.5 text-xs text-[#F4F7FB]">
          Query: “Which subjects are mandatory?”
        </div>
        <div className="mt-3 space-y-2">
          <div className="rounded-lg border border-[#34D399]/60 bg-[#34D399]/10 p-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#F4F7FB]">
              <span>Retrieved Chunk B</span>
              <Link2 className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#7BE7FF]">
              Source: {selectedFormat} · p. 14
            </div>
          </div>
          <div className="rounded-lg border border-[#7BE7FF]/45 bg-[#4F8CFF]/10 p-2.5 text-xs text-[#F4F7FB]">
            Retrieved Chunk A
            <div className="mt-0.5 font-mono text-[11px] text-[#AEB9CC]">Semantic + Keyword hit</div>
          </div>
        </div>
        {isTrace && (
          <div className="mt-3 text-xs font-semibold text-[#34D399]">
            Traced back to original document
          </div>
        )}
      </motion.div>

      {/* Bottom Characters: Andrii (Left, Document Preparation) & Nazarii (Center-Right, Processing Architecture) */}
      <div className="absolute bottom-[86px] left-[135px] z-30">
        <TeamCharacter
          character="andrii"
          pose={andriiPose}
          facing="right"
          scale={0.86}
          showRole
          customRole="Document Collection & Preparation"
          reducedMotion={reducedMotion}
        />
      </div>

      <div className="absolute bottom-[86px] left-[875px] z-30">
        <TeamCharacter
          character="nazarii"
          pose={nazariiPose}
          facing="right"
          scale={0.82}
          showRole
          customRole="Extraction & Indexing Engine"
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Stage 6 — Closing Takeaway */}
      <motion.div
        className="absolute bottom-[74px] right-16 z-30 max-w-[540px] text-right"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: stage >= 6 ? 1 : 0, y: stage >= 6 ? 0 : 14 }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-[24px] font-bold leading-snug text-[#F4F7FB]">
          Reliable answers start with a{' '}
          <span className="text-[#7BE7FF]">well-prepared knowledge base.</span>
        </p>
      </motion.div>
    </div>
  );
};
