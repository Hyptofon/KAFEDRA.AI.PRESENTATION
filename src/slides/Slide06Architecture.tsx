import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Shield, Globe, Server, Database, Sparkles, FileText, Search } from 'lucide-react';
import { DataConnection } from '../components/visuals/DataPacket';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

type ArchModuleId = 'frontend' | 'backend' | 'hybrid' | 'postgres' | 'openrouter' | 'admin' | 'answer';

const MODULE_INFO: Record<ArchModuleId, { title: string; summary: string }> = {
  frontend: {
    title: 'Frontend · Astro · React · TypeScript',
    summary: 'Sends user questions and displays streamed responses with source references.',
  },
  backend: {
    title: 'Go Backend · HTTP API & SSE Streaming',
    summary: 'Coordinates Hybrid RAG search, passes retrieved evidence to OpenRouter, and streams answers back.',
  },
  hybrid: {
    title: 'Hybrid RAG · Semantic + Keyword Search',
    summary: 'Combines meaning-based vector search and exact keyword matching to retrieve the best context.',
  },
  postgres: {
    title: 'PostgreSQL + pgvector Knowledge Base',
    summary: 'Stores indexed document chunks, embeddings, full-text indexes, and source metadata.',
  },
  openrouter: {
    title: 'OpenRouter AI Models',
    summary: 'Receives the user question together with retrieved document context and system instructions.',
  },
  admin: {
    title: 'Admin Panel · Protected Management',
    summary: 'Separate administrator workflow for uploading documents, reindexing, and configuring models/prompts.',
  },
  answer: {
    title: 'Answer with Sources',
    summary: 'Generated response returned through the Go backend to the user with traceable document sources.',
  },
};

const FLOW_STEPS: Array<{ step: number; module: ArchModuleId; label: string }> = [
  { step: 0, module: 'frontend', label: '1. User sends question via Frontend' },
  { step: 1, module: 'backend', label: '2. Go Backend receives request' },
  { step: 2, module: 'hybrid', label: '3. Hybrid RAG runs Semantic + Keyword search' },
  { step: 3, module: 'postgres', label: '4. PostgreSQL + pgvector returns relevant document chunks' },
  { step: 4, module: 'openrouter', label: '5. Go Backend sends question + retrieved context to OpenRouter AI Model' },
  { step: 5, module: 'answer', label: '6. Streamed Answer with Sources returns via Go Backend to User' },
];

export const Slide06Architecture: React.FC<SlideProps> = ({ stage, reducedMotion, replayNonce }) => {
  const [selectedModule, setSelectedModule] = useState<ArchModuleId | null>(null);
  const [flowStep, setFlowStep] = useState<number>(-1);
  const [flowRunId, setFlowRunId] = useState<number>(0);

  const showFrontend = stage >= 0;
  const showBackend = stage >= 1;
  const showPostgres = stage >= 2;
  const showHybrid = stage >= 3;
  const showOpenRouter = stage >= 4;
  const showAdmin = stage >= 5;
  const showFullDemo = stage >= 6 || flowRunId > 0;

  useEffect(() => {
    setSelectedModule(null);
    setFlowRunId(0);
    setFlowStep(-1);
  }, [replayNonce]);

  // Automatically animate the sequential question flow once assembled or when clicking "Run Question Flow"
  useEffect(() => {
    if (!showFullDemo) {
      setFlowStep(-1);
      return;
    }

    let current = 0;
    setFlowStep(0);
    const intervalMs = reducedMotion ? 450 : 1250;
    const timer = window.setInterval(() => {
      current += 1;
      if (current >= FLOW_STEPS.length) {
        current = 0;
      }
      setFlowStep(current);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [showFullDemo, flowRunId, reducedMotion]);

  const activeFlowModule = flowStep >= 0 ? FLOW_STEPS[flowStep]?.module : null;

  const isNodeHighlighted = (id: ArchModuleId) => {
    if (selectedModule === id) return true;
    if (activeFlowModule === id) return true;
    if (!showFullDemo) {
      if (stage === 0 && id === 'frontend') return true;
      if (stage === 1 && id === 'backend') return true;
      if (stage === 2 && id === 'postgres') return true;
      if (stage === 3 && id === 'hybrid') return true;
      if (stage === 4 && id === 'openrouter') return true;
      if (stage === 5 && id === 'admin') return true;
    }
    return false;
  };

  const nazariiPose =
    stage === 0
      ? 'reaching'
      : stage <= 3
        ? 'connecting'
        : stage <= 5
          ? 'configuring'
          : 'presenting';

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-11 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">06 · Architecture Blueprint</div>
        <h2 className="mt-1 text-[44px] font-bold tracking-tight text-[#F4F7FB]">
          System Architecture
        </h2>
        <p className="mt-0.5 text-[20px] font-medium text-[#7BE7FF]">
          A custom AI architecture.
        </p>
      </div>

      {/* Interactive Run Question Flow Button */}
      <div className="absolute top-12 right-16 z-30 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setFlowRunId((n) => n + 1)}
          className="inline-flex items-center gap-2.5 rounded-xl border border-[#7BE7FF]/55 bg-[#1B2440] px-5 py-2.5 text-sm font-semibold text-[#F4F7FB] transition-colors hover:bg-[#4F8CFF]/25 cursor-pointer whitespace-nowrap"
        >
          <Play className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
          Run Question Flow
        </button>
      </div>

      {/* SVG Architectural Connections (Strictly Accurate Flows!) */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {/* 1. Frontend -> Go Backend */}
        {showBackend && (
          <DataConnection
            d="M 415 510 L 575 510"
            color="#4F8CFF"
            packetColor="#7BE7FF"
            active={activeFlowModule === 'frontend' || activeFlowModule === 'backend' || !showFullDemo}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 2. Go Backend -> Hybrid RAG */}
        {showHybrid && (
          <DataConnection
            d="M 855 510 L 965 510"
            color="#4F8CFF"
            packetColor="#7BE7FF"
            active={activeFlowModule === 'backend' || activeFlowModule === 'hybrid' || !showFullDemo}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 3. Hybrid RAG dual paths (Semantic Search + Keyword Search) -> PostgreSQL */}
        {showHybrid && showPostgres && (
          <>
            <DataConnection
              d="M 1095 585 C 1095 655, 1020 695, 1020 735"
              color="#7BE7FF"
              packetColor="#F4F7FB"
              active={activeFlowModule === 'hybrid' || activeFlowModule === 'postgres' || !showFullDemo}
              reducedMotion={reducedMotion}
            />
            <DataConnection
              d="M 1185 585 C 1185 655, 1245 695, 1245 735"
              color="#4F8CFF"
              packetColor="#7BE7FF"
              active={activeFlowModule === 'hybrid' || activeFlowModule === 'postgres' || !showFullDemo}
              reducedMotion={reducedMotion}
            />
          </>
        )}

        {/* Fallback Backend -> PostgreSQL before Hybrid RAG expands */}
        {showPostgres && !showHybrid && (
          <DataConnection
            d="M 760 585 C 760 725, 895 790, 965 790"
            color="#4F8CFF"
            packetColor="#7BE7FF"
            reducedMotion={reducedMotion}
          />
        )}

        {/* 4. Retrieved Context -> OpenRouter AI Models (Strictly AFTER Retrieval!) */}
        {showOpenRouter && (
          <DataConnection
            d="M 1295 510 L 1475 510"
            color="#7BE7FF"
            packetColor="#F4F7FB"
            active={activeFlowModule === 'postgres' || activeFlowModule === 'openrouter' || !showFullDemo}
            strokeWidth={2.6}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 5. OpenRouter -> Go Backend -> Answer with Sources return path */}
        {showOpenRouter && (
          <DataConnection
            d="M 1635 585 C 1635 660, 1595 665, 1525 665 L 745 665 C 690 665, 690 620, 690 588"
            color="#34D399"
            packetColor="#7BE7FF"
            dashed={!showFullDemo}
            active={activeFlowModule === 'openrouter' || activeFlowModule === 'answer'}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 6. Separate Document Ingestion Flow: Admin Panel -> Go Backend -> Document Processing -> PostgreSQL */}
        {showAdmin && (
          <>
            <DataConnection
              d="M 865 245 L 995 245"
              color="#8D7CFF"
              packetColor="#7BE7FF"
              duration={2.6}
              reducedMotion={reducedMotion}
            />
            <DataConnection
              d="M 1315 245 C 1415 245, 1415 795, 1320 795"
              color="#8D7CFF"
              packetColor="#7BE7FF"
              duration={3.1}
              reducedMotion={reducedMotion}
            />
            <DataConnection
              d="M 715 305 L 715 430"
              color="#8D7CFF"
              packetColor="#7BE7FF"
              dashed
              showPacket={false}
              reducedMotion={reducedMotion}
            />
          </>
        )}
      </svg>

      {/* UPPER SEPARATE TRACK: Document Ingestion & Administration (Stage 5+) */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: showAdmin ? 1 : 0, y: showAdmin ? 0 : -18 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className="absolute top-[185px] left-[575px] z-20 flex items-center gap-[130px]"
      >
        <button
          type="button"
          onClick={() => setSelectedModule(selectedModule === 'admin' ? null : 'admin')}
          className={`w-[290px] rounded-2xl border p-4 text-left transition-all cursor-pointer ${
            isNodeHighlighted('admin')
              ? 'border-[#8D7CFF] bg-[#1B2440] shadow-xl'
              : 'border-[#8D7CFF]/40 bg-[#151C2F]/92'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-base font-bold text-[#F4F7FB]">
              <Shield className="h-4 w-4 text-[#8D7CFF]" aria-hidden="true" />
              Admin Panel
            </span>
            <span className="font-mono text-[11px] text-[#8D7CFF]">Protected</span>
          </div>
          <p className="mt-1.5 text-xs text-[#AEB9CC]">
            Document uploads · Models · System prompt
          </p>
        </button>

        <div className="w-[320px] rounded-2xl border border-[#8D7CFF]/35 bg-[#151C2F]/88 p-4">
          <div className="text-xs font-mono text-[#8D7CFF]">DOCUMENT INGESTION FLOW</div>
          <div className="mt-1 text-base font-bold text-[#F4F7FB]">
            Extract · OCR · Chunk · Index
          </div>
          <div className="mt-1 text-xs text-[#AEB9CC]">Feeds PostgreSQL Knowledge Base</div>
        </div>
      </motion.div>

      {/* MAIN HORIZONTAL QUESTION FLOW */}
      {/* Node 1: Frontend */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'frontend' ? null : 'frontend')}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: showFrontend ? 1 : 0, x: showFrontend ? 0 : -30 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className={`absolute left-[125px] top-[432px] z-20 w-[290px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('frontend')
            ? 'border-[#7BE7FF] bg-[#1B2440] shadow-2xl'
            : 'border-[#4F8CFF]/35 bg-[#151C2F]/92'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Globe className="h-5 w-5 text-[#7BE7FF]" aria-hidden="true" />
          <span className="text-xl font-bold text-[#F4F7FB]">Frontend</span>
        </div>
        <div className="mt-2 font-mono text-xs text-[#7BE7FF]">Astro · React · TypeScript</div>
        <div className="mt-2 text-xs text-[#AEB9CC]">User question input &amp; streamed answer display</div>
      </motion.button>

      {/* Node 2: Go Backend */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'backend' ? null : 'backend')}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: showBackend ? 1 : 0, scale: showBackend ? 1 : 0.9 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className={`absolute left-[575px] top-[432px] z-20 w-[280px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('backend')
            ? 'border-[#7BE7FF] bg-[#1B2440] shadow-2xl'
            : 'border-[#4F8CFF]/40 bg-[#151C2F]/92'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Server className="h-5 w-5 text-[#4F8CFF]" aria-hidden="true" />
          <span className="text-xl font-bold text-[#F4F7FB]">Go Backend</span>
        </div>
        <div className="mt-2 font-mono text-xs text-[#7BE7FF]">HTTP API · SSE Streaming</div>
        <div className="mt-2 text-xs text-[#AEB9CC]">Orchestrates retrieval, prompts &amp; streaming</div>
      </motion.button>

      {/* Node 3: Hybrid RAG */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'hybrid' ? null : 'hybrid')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showHybrid ? 1 : 0, y: showHybrid ? 0 : 20 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className={`absolute left-[965px] top-[432px] z-20 w-[330px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('hybrid')
            ? 'border-[#7BE7FF] bg-[#1B2440] shadow-2xl'
            : 'border-[#7BE7FF]/40 bg-[#151C2F]/92'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Search className="h-5 w-5 text-[#7BE7FF]" aria-hidden="true" />
          <span className="text-xl font-bold text-[#F4F7FB]">Hybrid RAG</span>
        </div>
        <div className="mt-2 text-sm font-semibold text-[#7BE7FF]">
          Semantic Search + Keyword Search
        </div>
        <div className="mt-1.5 text-xs text-[#AEB9CC]">
          Merges vector &amp; full-text matches into grounded context
        </div>
      </motion.button>

      {/* Labels on the two Hybrid Search routes */}
      {showHybrid && (
        <>
          <div className="pointer-events-none absolute left-[955px] top-[622px] z-20 font-mono text-xs text-[#7BE7FF]">
            Semantic Search
          </div>
          <div className="pointer-events-none absolute left-[1210px] top-[622px] z-20 font-mono text-xs text-[#4F8CFF]">
            Keyword Search
          </div>
        </>
      )}

      {/* Node 4: PostgreSQL + pgvector Knowledge Base */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'postgres' ? null : 'postgres')}
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: showPostgres ? 1 : 0, y: showPostgres ? 0 : 26 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className={`absolute left-[965px] top-[735px] z-20 w-[355px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('postgres')
            ? 'border-[#7BE7FF] bg-[#1B2440] shadow-2xl'
            : 'border-[#4F8CFF]/45 bg-[#151C2F]/94'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Database className="h-5 w-5 text-[#4F8CFF]" aria-hidden="true" />
          <span className="text-xl font-bold text-[#F4F7FB]">PostgreSQL + pgvector</span>
        </div>
        <div className="mt-2 text-xs text-[#AEB9CC]">
          Indexed chunks · Embeddings · Full-text search · Source metadata
        </div>
        {/* Visual indexed blocks inside DB */}
        <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3].map((b) => (
            <div
              key={b}
              className={`h-3 rounded ${
                activeFlowModule === 'postgres' && (b === 0 || b === 2)
                  ? 'bg-[#7BE7FF]'
                  : 'bg-[#4F8CFF]/35'
              }`}
            />
          ))}
        </div>
      </motion.button>

      {/* Node 5: OpenRouter AI Models (STRICTLY receives Retrieved Context!) */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'openrouter' ? null : 'openrouter')}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: showOpenRouter ? 1 : 0, x: showOpenRouter ? 0 : 30 }}
        transition={{ duration: reducedMotion ? 0.12 : 0.55 }}
        className={`absolute left-[1475px] top-[432px] z-20 w-[325px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('openrouter')
            ? 'border-[#7BE7FF] bg-[#1B2440] shadow-2xl'
            : 'border-[#4F8CFF]/40 bg-[#151C2F]/92'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#7BE7FF]" aria-hidden="true" />
          <span className="text-xl font-bold text-[#F4F7FB]">OpenRouter AI Models</span>
        </div>
        <div className="mt-2 text-xs font-mono text-[#7BE7FF]">
          Question + Retrieved Context + Rules
        </div>
        <div className="mt-1.5 text-xs text-[#AEB9CC]">
          Configurable external LLMs generate grounded answers
        </div>
      </motion.button>

      {/* Output Badge: Answer with Sources */}
      <motion.button
        type="button"
        onClick={() => setSelectedModule(selectedModule === 'answer' ? null : 'answer')}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: showOpenRouter ? 1 : 0, y: showOpenRouter ? 0 : 16 }}
        transition={{ duration: 0.5 }}
        className={`absolute left-[575px] top-[735px] z-20 w-[290px] rounded-2xl border p-5 text-left transition-all cursor-pointer ${
          isNodeHighlighted('answer')
            ? 'border-[#34D399] bg-[#1B2440] shadow-2xl'
            : 'border-[#34D399]/35 bg-[#151C2F]/92'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <FileText className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
          <span className="text-lg font-bold text-[#F4F7FB]">Answer with Sources</span>
        </div>
        <div className="mt-1.5 text-xs text-[#AEB9CC]">
          Streamed via Go Backend to Frontend with document links
        </div>
      </motion.button>

      {/* Active Flow Status Readout (Stage 6 or Clicked Module Info) */}
      <div className="absolute bottom-[68px] left-[575px] right-16 z-30">
        <div className="flex items-center justify-between rounded-xl border border-[#4F8CFF]/30 bg-[#151C2F]/92 px-6 py-3.5">
          <div className="text-[16px] font-medium text-[#F4F7FB]">
            {selectedModule ? (
              <span>
                <strong className="text-[#7BE7FF]">{MODULE_INFO[selectedModule].title}:</strong>{' '}
                {MODULE_INFO[selectedModule].summary}
              </span>
            ) : flowStep >= 0 ? (
              <span>
                <span className="font-mono text-xs text-[#7BE7FF] mr-3">LIVE FLOW TRACE</span>
                {FLOW_STEPS[flowStep].label}
              </span>
            ) : (
              <span className="text-[#AEB9CC]">
                Retrieved document context is always supplied to OpenRouter before an answer is generated.
              </span>
            )}
          </div>
          {selectedModule && (
            <button
              type="button"
              onClick={() => setSelectedModule(null)}
              className="ml-4 text-xs font-semibold text-[#7BE7FF] hover:underline cursor-pointer whitespace-nowrap"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>

      {/* Nazarii Voitiuk foreground architect */}
      <motion.div
        className="absolute bottom-[82px] left-[165px] z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TeamCharacter
          character="nazarii"
          pose={nazariiPose}
          facing="right"
          scale={0.95}
          showRole
          customRole="System Architecture & AI Core"
          reducedMotion={reducedMotion}
        />
      </motion.div>
    </div>
  );
};
