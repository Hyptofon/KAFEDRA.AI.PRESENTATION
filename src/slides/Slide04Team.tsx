import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Database, Cpu, Layout, FileCheck2 } from 'lucide-react';
import { AiCore } from '../components/visuals/AiCore';
import { DataConnection } from '../components/visuals/DataPacket';
import { TeamCharacter } from '../components/visuals/TeamCharacters';
import type { SlideProps } from './types';

type MemberKey = 'nazarii' | 'maksym' | 'andrii';

export const Slide04Team: React.FC<SlideProps> = ({ stage, reducedMotion }) => {
  const [focusedMember, setFocusedMember] = useState<MemberKey | null>(null);

  const nazariiActive = stage >= 0;
  const maksymActive = stage >= 1;
  const andriiActive = stage >= 2;
  const collaborationActive = stage >= 3;

  const isHighlighted = (member: MemberKey) => {
    if (focusedMember) return focusedMember === member;
    if (collaborationActive) return true;
    if (stage === 0) return member === 'nazarii';
    if (stage === 1) return member === 'maksym';
    return member === 'andrii';
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-12 left-16 z-30">
        <div className="text-sm font-mono text-[#7BE7FF]/80">04 · Team &amp; Responsibilities</div>
        <h2 className="mt-1.5 text-[46px] font-bold tracking-tight text-[#F4F7FB]">
          Meet Our Team
        </h2>
      </div>

      {/* Central Top Kafedra.AI Hub */}
      <motion.div
        className="absolute top-[52px] left-1/2 z-20 -translate-x-1/2"
        animate={{ scale: collaborationActive ? 1.05 : 0.92 }}
        transition={{ duration: 0.6 }}
      >
        <AiCore
          size={165}
          mode={collaborationActive ? 'pulsing' : 'active'}
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* SVG Collaboration Connections from Workspaces to Core */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        aria-hidden="true"
      >
        {nazariiActive && (
          <DataConnection
            d="M 380 340 C 380 215, 760 190, 880 150"
            color="#4F8CFF"
            packetColor="#7BE7FF"
            active={collaborationActive || isHighlighted('nazarii')}
            reducedMotion={reducedMotion}
          />
        )}
        {maksymActive && (
          <DataConnection
            d="M 960 340 L 960 220"
            color="#8D7CFF"
            packetColor="#7BE7FF"
            active={collaborationActive || isHighlighted('maksym')}
            reducedMotion={reducedMotion}
          />
        )}
        {andriiActive && (
          <DataConnection
            d="M 1540 340 C 1540 215, 1160 190, 1040 150"
            color="#38BDF8"
            packetColor="#34D399"
            active={collaborationActive || isHighlighted('andrii')}
            reducedMotion={reducedMotion}
          />
        )}
      </svg>

      {/* Three Connected Spatial Development Workspaces */}
      <div className="absolute top-[315px] inset-x-16 z-20 grid grid-cols-3 gap-10">
        {/* Workspace 1: Nazarii Voitiuk */}
        <motion.button
          type="button"
          onClick={() => setFocusedMember(focusedMember === 'nazarii' ? null : 'nazarii')}
          aria-label="Focus Nazarii Voitiuk workspace"
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: nazariiActive ? (isHighlighted('nazarii') ? 1 : 0.55) : 0,
            y: nazariiActive ? 0 : 30,
          }}
          transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
          className={`relative flex flex-col justify-between rounded-2xl border p-7 text-left transition-all cursor-pointer h-[565px] ${
            isHighlighted('nazarii')
              ? 'border-[#4F8CFF] bg-[#151C2F]/92 shadow-2xl'
              : 'border-[#4F8CFF]/22 bg-[#151C2F]/65'
          }`}
        >
          {/* Miniature Engineering Workstation Visual */}
          <div className="relative h-[265px] w-full rounded-xl border border-[#4F8CFF]/25 bg-[#0B1020]/75 p-4 overflow-hidden">
            {/* Floating architecture modules Nazarii connects */}
            <div className="flex flex-col gap-2.5 w-[215px]">
              <motion.div
                animate={{ x: isHighlighted('nazarii') ? 0 : -8 }}
                className="flex items-center gap-2.5 rounded-lg border border-[#4F8CFF]/45 bg-[#1B2440] px-3 py-2 text-xs font-medium text-[#7BE7FF]"
              >
                <Cpu className="h-4 w-4 text-[#4F8CFF]" aria-hidden="true" />
                Backend &amp; Smart Search
              </motion.div>
              <motion.div
                animate={{ x: isHighlighted('nazarii') ? 8 : 0 }}
                className="flex items-center gap-2.5 rounded-lg border border-[#7BE7FF]/40 bg-[#1B2440] px-3 py-2 text-xs font-medium text-[#F4F7FB]"
              >
                <Database className="h-4 w-4 text-[#7BE7FF]" aria-hidden="true" />
                Document Knowledge Base
              </motion.div>
              <div className="rounded-lg border border-[#4F8CFF]/25 bg-[#151C2F] px-3 py-2 text-[12px] text-[#AEB9CC]">
                Finds the right answers fast
              </div>
            </div>

            <div className="absolute right-3 bottom-1">
              <TeamCharacter
                character="nazarii"
                pose={isHighlighted('nazarii') ? 'connecting' : 'idle'}
                facing="left"
                scale={0.86}
                hideLabel
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-[26px] font-bold text-[#F4F7FB]">Nazarii Voitiuk</h3>
            <div className="mt-1 text-base font-semibold text-[#4F8CFF]">
              Full-Stack Developer &amp; Team Lead
            </div>
            <ul className="mt-4 space-y-2 text-[16px] text-[#AEB9CC]">
              <li className="text-[#F4F7FB]">System Architecture</li>
              <li>AI Core &amp; Backend</li>
              <li>Initial Frontend</li>
              <li>Team Coordination</li>
            </ul>
          </div>
        </motion.button>

        {/* Workspace 2: Maksym Basok */}
        <motion.button
          type="button"
          onClick={() => setFocusedMember(focusedMember === 'maksym' ? null : 'maksym')}
          aria-label="Focus Maksym Basok workspace"
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: maksymActive ? (isHighlighted('maksym') ? 1 : 0.55) : 0,
            y: maksymActive ? 0 : 30,
          }}
          transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
          className={`relative flex flex-col justify-between rounded-2xl border p-7 text-left transition-all cursor-pointer h-[565px] ${
            isHighlighted('maksym')
              ? 'border-[#8D7CFF] bg-[#151C2F]/92 shadow-2xl'
              : 'border-[#8D7CFF]/22 bg-[#151C2F]/65'
          }`}
        >
          {/* Main Frontend UI Workspace Visual */}
          <div className="relative h-[265px] w-full rounded-xl border border-[#8D7CFF]/30 bg-[#0B1020]/75 p-4 overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#AEB9CC]">
              <span className="inline-flex items-center gap-1.5 text-[#8D7CFF]">
                <Layout className="h-3.5 w-3.5" aria-hidden="true" />
                Main Frontend UI
              </span>
              <span className="text-[#34D399]">Implemented</span>
            </div>

            <div className="mt-3 w-[230px] rounded-lg border border-[#8D7CFF]/45 bg-[#151C2F]/90 p-3 space-y-2.5">
              <div className="h-3 w-2/3 rounded bg-[#8D7CFF]/55" />
              <div className="grid grid-cols-2 gap-2">
                <motion.div
                  animate={{ y: isHighlighted('maksym') ? -2 : 0 }}
                  className="h-14 rounded border border-[#4F8CFF]/45 bg-[#1B2440]/85 p-2 space-y-1.5"
                >
                  <div className="h-1.5 w-3/4 rounded bg-[#7BE7FF]/70" />
                  <div className="h-1.5 w-1/2 rounded bg-[#AEB9CC]/35" />
                </motion.div>
                <motion.div
                  animate={{ y: isHighlighted('maksym') ? 2 : 0 }}
                  className="h-14 rounded border border-[#7BE7FF]/45 bg-[#1B2440]/85 p-2 space-y-1.5"
                >
                  <div className="h-1.5 w-4/5 rounded bg-[#8D7CFF]/70" />
                  <div className="h-1.5 w-2/3 rounded bg-[#AEB9CC]/35" />
                </motion.div>
              </div>
              <div className="flex items-center justify-between rounded border border-[#7BE7FF]/35 bg-[#0B1020]/85 px-2.5 py-1.5">
                <div className="h-1.5 w-2/3 rounded bg-[#AEB9CC]/45" />
                <div className="h-2.5 w-5 rounded bg-[#4F8CFF]/80" />
              </div>
            </div>

            <div className="absolute right-3 bottom-1">
              <TeamCharacter
                character="maksym"
                pose={isHighlighted('maksym') ? 'arranging' : 'idle'}
                facing="left"
                scale={0.86}
                hideLabel
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-[26px] font-bold text-[#F4F7FB]">Maksym Basok</h3>
            <div className="mt-1 text-base font-semibold text-[#8D7CFF]">
              Frontend Developer
            </div>
            <ul className="mt-4 space-y-2 text-[16px] text-[#AEB9CC]">
              <li className="text-[#F4F7FB]">Main Frontend Implementation</li>
              <li>User Interface &amp; Layout</li>
              <li>Visual Direction</li>
            </ul>
          </div>
        </motion.button>

        {/* Workspace 3: Andrii Vlasenko */}
        <motion.button
          type="button"
          onClick={() => setFocusedMember(focusedMember === 'andrii' ? null : 'andrii')}
          aria-label="Focus Andrii Vlasenko workspace"
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: andriiActive ? (isHighlighted('andrii') ? 1 : 0.55) : 0,
            y: andriiActive ? 0 : 30,
          }}
          transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
          className={`relative flex flex-col justify-between rounded-2xl border p-7 text-left transition-all cursor-pointer h-[565px] ${
            isHighlighted('andrii')
              ? 'border-[#38BDF8] bg-[#151C2F]/92 shadow-2xl'
              : 'border-[#38BDF8]/22 bg-[#151C2F]/65'
          }`}
        >
          {/* Document Preparation & Verification Checklist Visual */}
          <div className="relative h-[265px] w-full rounded-xl border border-[#38BDF8]/25 bg-[#0B1020]/75 p-4 overflow-hidden">
            <div className="w-[225px] space-y-2.5">
              <div className="flex items-center gap-2 rounded-lg border border-[#38BDF8]/35 bg-[#1B2440] px-3 py-2 text-xs font-mono text-[#7BE7FF]">
                <FileCheck2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                University Files Ready
              </div>
              <div className="rounded-lg border border-[#34D399]/35 bg-[#151C2F] p-3 space-y-2 text-xs text-[#F4F7FB]">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span>Files organized &amp; checked</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span>Answers checked against files</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span>Gaps flagged for review</span>
                </div>
              </div>
            </div>

            <div className="absolute right-3 bottom-1">
              <TeamCharacter
                character="andrii"
                pose={isHighlighted('andrii') ? 'checking' : 'carrying'}
                facing="left"
                scale={0.86}
                hideLabel
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-[26px] font-bold text-[#F4F7FB]">Andrii Vlasenko</h3>
            <div className="mt-1 text-base font-semibold text-[#38BDF8]">
              QA Engineer
            </div>
            <ul className="mt-4 space-y-2 text-[16px] text-[#AEB9CC]">
              <li className="text-[#F4F7FB]">Document Collection</li>
              <li>Testing</li>
              <li>Answer Verification</li>
            </ul>
          </div>
        </motion.button>
      </div>

      {/* Stage 3 — Unified Closing Banner */}
      <motion.div
        className="absolute bottom-[68px] inset-x-0 z-30 text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: collaborationActive ? 1 : 0, y: collaborationActive ? 0 : 14 }}
        transition={{ duration: 0.55 }}
      >
        <p className="text-[28px] font-bold tracking-tight text-[#F4F7FB]">
          One team. <span className="text-[#7BE7FF]">One intelligent assistant.</span>
        </p>
      </motion.div>
    </div>
  );
};
