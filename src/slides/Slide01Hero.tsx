import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Search, Sparkles } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { AcademicDocument, type DocFormat } from '../components/visuals/DocumentObjects';
import { DataConnection } from '../components/visuals/DataPacket';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

const ECOSYSTEM_DOCS: Array<{
  format: DocFormat;
  title: string;
  x: number;
  y: number;
  pathToCore: string;
}> = [
  { format: 'PDF', title: 'Academic Programme', x: 138, y: 170, pathToCore: 'M 326 232 C 510 232, 650 320, 848 395' },
  { format: 'DOCX', title: 'Subject Syllabus', x: 158, y: 455, pathToCore: 'M 346 510 C 520 510, 665 462, 845 430' },
  { format: 'XLSX', title: 'Curriculum Plan', x: 1590, y: 170, pathToCore: 'M 1590 232 C 1410 232, 1270 320, 1072 395' },
  { format: 'TXT', title: 'Department Notes', x: 1570, y: 455, pathToCore: 'M 1570 510 C 1400 510, 1255 462, 1075 430' },
];

const INTERACTION_NODES = [
  { id: 'search', label: 'Search', Icon: Search, x: 520, y: 200, path: 'M 596 235 C 690 270, 775 335, 860 385' },
  { id: 'chat', label: 'Chat', Icon: MessageSquare, x: 1320, y: 200, path: 'M 1320 235 C 1225 270, 1145 335, 1060 385' },
  { id: 'answers', label: 'Answers', Icon: Sparkles, x: 960, y: 132, path: 'M 960 198 L 960 288' },
];

const CONVERGING_POINTS = [
  { x: 240, y: 180 },
  { x: 1680, y: 190 },
  { x: 310, y: 690 },
  { x: 1610, y: 670 },
  { x: 720, y: 140 },
  { x: 1210, y: 150 },
  { x: 640, y: 640 },
  { x: 1280, y: 640 },
];

export const Slide01Hero: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const showIdentity = stage >= 1;
  const showEcosystem = stage >= 2;
  const showTeam = stage >= 3;

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Top quiet academic project header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: showIdentity ? 1 : 0.45, y: 0 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.6 }}
        className="absolute top-10 inset-x-0 z-20 flex items-center justify-between px-16 text-sm text-[#AEB9CC]"
      >
        <span className="font-medium tracking-wide text-[#F4F7FB]/90">
          Group Project — Your Own AI Agent
        </span>
        <span className="font-mono text-xs text-[#7BE7FF]/80">
          01 / 12
        </span>
      </motion.div>

      {/* SVG Connections & Converging Light Points */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {/* Stage 0 converging light points into core */}
        {!reducedMotion &&
          CONVERGING_POINTS.map((pt, idx) => (
            <motion.circle
              key={`pt-${idx}`}
              r={stage === 0 ? 3.5 : 2}
              fill={idx % 2 === 0 ? '#7BE7FF' : '#4F8CFF'}
              initial={{ cx: pt.x, cy: pt.y, opacity: 0 }}
              animate={{
                cx: [pt.x, 960],
                cy: [pt.y, 415],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: 2.8,
                delay: idx * 0.24,
                repeat: stage === 0 ? Infinity : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}

        {/* Stage 1 expanding activation wave */}
        {showIdentity && !reducedMotion && (
          <motion.circle
            cx="960"
            cy="415"
            r={120}
            fill="none"
            stroke="#7BE7FF"
            strokeWidth="1.6"
            style={{ transformOrigin: '960px 415px' }}
            initial={{ scale: 0.7, opacity: 0.7 }}
            animate={{ scale: 5.2, opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        )}

        {/* Stage 2 ecosystem paths */}
        {showEcosystem && (
          <g>
            {ECOSYSTEM_DOCS.map((doc, i) => (
              <DataConnection
                key={doc.format}
                d={doc.pathToCore}
                color="#4F8CFF"
                packetColor="#7BE7FF"
                delay={i * 0.12}
                duration={2.5}
                reducedMotion={reducedMotion}
              />
            ))}
            {INTERACTION_NODES.map((node, i) => (
              <DataConnection
                key={node.id}
                d={node.path}
                color="#7BE7FF"
                packetColor="#F4F7FB"
                delay={0.25 + i * 0.1}
                duration={2.1}
                strokeWidth={1.6}
                reducedMotion={reducedMotion}
              />
            ))}
          </g>
        )}
      </svg>

      {/* Central AI Core */}
      <motion.div
        className="absolute left-1/2 z-20 -translate-x-1/2"
        initial={{ top: 340, scale: 0.78, opacity: 0 }}
        animate={{
          top: showTeam ? 250 : showIdentity ? 275 : 340,
          scale: showTeam ? 0.92 : 1,
          opacity: 1,
        }}
        transition={{ duration: reducedMotion ? 0.15 : 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <AiCore
          size={280}
          mode={stage === 0 ? 'activating' : showEcosystem ? 'pulsing' : 'active'}
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Product Identity Typography */}
      <motion.div
        className="absolute inset-x-0 z-30 flex flex-col items-center text-center px-12"
        initial={{ top: 615, opacity: 0, y: 24 }}
        animate={{
          top: showTeam ? 535 : 570,
          opacity: showIdentity ? 1 : 0,
          y: showIdentity ? 0 : 24,
        }}
        transition={{ duration: reducedMotion ? 0.15 : 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="text-[78px] font-extrabold leading-none tracking-tight text-[#F4F7FB]"
          style={{ textShadow: '0 8px 36px rgba(79,140,255,0.34)' }}
        >
          Kafedra<span className="text-[#7BE7FF]">.AI</span>
        </h1>
        <p className="mt-3 text-[30px] font-semibold tracking-tight text-[#7BE7FF]">
          Your Academic AI Assistant
        </p>
        <p className="mt-2.5 max-w-3xl text-[20px] font-normal text-[#AEB9CC]">
          From scattered academic documents to one intelligent assistant.
        </p>
      </motion.div>

      {/* Ecosystem Document Objects (Stage 2+) */}
      {ECOSYSTEM_DOCS.map((doc, idx) => (
        <motion.div
          key={doc.format}
          className="absolute z-20"
          style={{ left: doc.x, top: doc.y }}
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{
            opacity: showEcosystem ? 1 : 0,
            scale: showEcosystem ? 1 : 0.82,
            y: showEcosystem ? 0 : 18,
          }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.65,
            delay: showEcosystem ? idx * 0.1 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <AcademicDocument format={doc.format} title={doc.title} size="md" highlighted={showEcosystem} />
        </motion.div>
      ))}

      {/* Ecosystem Interaction Symbols (Search, Chat, Sources) */}
      {INTERACTION_NODES.map(({ id, label, Icon, x, y }, idx) => (
        <motion.div
          key={id}
          className="absolute z-20 -translate-x-1/2 flex items-center gap-2.5 rounded-xl border border-[#4F8CFF]/35 bg-[#151C2F]/90 px-4 py-2.5 shadow-lg"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: showEcosystem ? 1 : 0, scale: showEcosystem ? 1 : 0.85 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.55,
            delay: showEcosystem ? 0.25 + idx * 0.1 : 0,
          }}
        >
          <Icon className="h-5 w-5 text-[#7BE7FF]" aria-hidden="true" />
          <span className="text-sm font-semibold text-[#F4F7FB] whitespace-nowrap">{label}</span>
        </motion.div>
      ))}

      {/* Stage 3 — Integrated Team Stage Strip */}
      <motion.div
        className="absolute bottom-[74px] inset-x-16 z-30"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: showTeam ? 1 : 0, y: showTeam ? 0 : 36 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto max-w-[1440px] border-t border-[#4F8CFF]/22 pt-5">
          <div className="grid grid-cols-3 items-end gap-12 px-10">
            <motion.div
              className="flex items-center justify-center gap-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: showTeam ? 1 : 0, y: showTeam ? 0 : 18 }}
              transition={{ duration: 0.5, delay: showTeam ? 0.08 : 0 }}
            >
              <TeamCharacter
                character="nazarii"
                pose="presenting"
                scale={0.62}
                hideLabel
                reducedMotion={reducedMotion}
              />
              <div className="text-left">
                <div className="text-lg font-bold text-[#F4F7FB]">Nazarii Voitiuk</div>
                <div className="mt-0.5 text-sm font-medium text-[#7BE7FF]">
                  Full-Stack Developer &amp; Team Lead
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center justify-center gap-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: showTeam ? 1 : 0, y: showTeam ? 0 : 18 }}
              transition={{ duration: 0.5, delay: showTeam ? 0.2 : 0 }}
            >
              <TeamCharacter
                character="maksym"
                pose="arranging"
                scale={0.62}
                hideLabel
                reducedMotion={reducedMotion}
              />
              <div className="text-left">
                <div className="text-lg font-bold text-[#F4F7FB]">Maksym Basok</div>
                <div className="mt-0.5 text-sm font-medium text-[#8D7CFF]">
                  Frontend Developer
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center justify-center gap-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: showTeam ? 1 : 0, y: showTeam ? 0 : 18 }}
              transition={{ duration: 0.5, delay: showTeam ? 0.32 : 0 }}
            >
              <TeamCharacter
                character="andrii"
                pose="carrying"
                facing="left"
                scale={0.62}
                hideLabel
                reducedMotion={reducedMotion}
              />
              <div className="text-left">
                <div className="text-lg font-bold text-[#F4F7FB]">Andrii Vlasenko</div>
                <div className="mt-0.5 text-sm font-medium text-[#38BDF8]">
                  QA Engineer
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
