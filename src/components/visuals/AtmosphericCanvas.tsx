import React from 'react';
import { motion } from 'motion/react';
import type { SlideTheme } from '../../engine/slidesConfig';

interface AtmosphericCanvasProps {
  theme: SlideTheme;
  reducedMotion: boolean;
}

interface AmbientParticle {
  id: number;
  x: number;
  y: number;
  r: number;
  opacity: number;
  dx: number;
  dy: number;
  duration: number;
}

const PARTICLES: AmbientParticle[] = Array.from({ length: 28 }, (_, i) => {
  const seed = (i * 73 + 19) % 100;
  const seed2 = (i * 41 + 37) % 100;
  return {
    id: i,
    x: 80 + ((seed * 17.6) % 1760),
    y: 60 + ((seed2 * 9.6) % 960),
    r: 1.4 + (i % 3) * 0.85,
    opacity: 0.14 + (i % 4) * 0.08,
    dx: ((i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6)),
    dy: ((i % 3 === 0 ? -1 : 1) * (10 + (i % 4) * 5)),
    duration: 11 + (i % 7) * 2.2,
  };
});

export const AtmosphericCanvas: React.FC<AtmosphericCanvasProps> = ({ theme, reducedMotion }) => {
  const isBlueprint = theme === 'blueprint' || theme === 'pipeline';
  const isChaos = theme === 'chaos';
  const isSplit = theme === 'split';
  const isQa = theme === 'qa-lab';
  const isLaunch = theme === 'launch';
  const isRoadmap = theme === 'roadmap';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B1020]"
      aria-hidden="true"
    >
      {/* Primary theme-adapted radial lighting */}
      <motion.div
        key={`lighting-${theme}`}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.9 }}
        className="absolute inset-0"
        style={{
          background: isSplit
            ? 'radial-gradient(64% 72% at 24% 46%, rgba(79,140,255,0.16) 0%, rgba(11,16,32,0) 70%), radial-gradient(60% 70% at 78% 48%, rgba(245,184,65,0.12) 0%, rgba(11,16,32,0) 70%)'
            : isChaos
              ? 'radial-gradient(56% 62% at 32% 40%, rgba(79,140,255,0.11) 0%, rgba(11,16,32,0) 68%), radial-gradient(46% 52% at 75% 28%, rgba(245,184,65,0.08) 0%, rgba(11,16,32,0) 66%)'
              : isLaunch
                ? 'radial-gradient(54% 58% at 50% 42%, rgba(79,140,255,0.26) 0%, rgba(123,231,255,0.08) 38%, rgba(11,16,32,0) 72%)'
                : isRoadmap
                  ? 'radial-gradient(68% 60% at 20% 62%, rgba(79,140,255,0.18) 0%, rgba(11,16,32,0) 62%), radial-gradient(58% 60% at 82% 34%, rgba(123,231,255,0.12) 0%, rgba(11,16,32,0) 68%)'
                  : isQa
                    ? 'radial-gradient(58% 64% at 52% 46%, rgba(52,211,153,0.09) 0%, rgba(79,140,255,0.10) 40%, rgba(11,16,32,0) 74%)'
                    : 'radial-gradient(60% 62% at 50% 42%, rgba(79,140,255,0.17) 0%, rgba(123,231,255,0.05) 42%, rgba(11,16,32,0) 74%)',
        }}
      />

      {/* Technical architectural grid layer */}
      <svg
        viewBox="0 0 1920 1080"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="kafedra-grid-fine" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#4F8CFF"
              strokeWidth="0.6"
              strokeOpacity={isBlueprint ? '0.14' : isQa ? '0.11' : '0.065'}
            />
          </pattern>
          <pattern id="kafedra-grid-major" width="240" height="240" patternUnits="userSpaceOnUse">
            <path
              d="M 240 0 L 0 0 0 240"
              fill="none"
              stroke="#7BE7FF"
              strokeWidth="0.9"
              strokeOpacity={isBlueprint ? '0.16' : '0.06'}
            />
          </pattern>
          <radialGradient id="kafedra-vignette" cx="50%" cy="48%" r="65%">
            <stop offset="55%" stopColor="#0B1020" stopOpacity="0" />
            <stop offset="100%" stopColor="#070B16" stopOpacity="0.82" />
          </radialGradient>
        </defs>

        {/* Slightly rotated unsettled grid for Problem / Chaos */}
        <g
          transform={isChaos ? 'rotate(-2.5 960 540) translate(-20 -10)' : undefined}
          opacity={isLaunch ? 0.55 : 1}
        >
          <rect width="1920" height="1080" fill="url(#kafedra-grid-fine)" />
          <rect width="1920" height="1080" fill="url(#kafedra-grid-major)" />
        </g>

        {/* Horizon arcs for Solution / Roadmap / Launch */}
        {(theme === 'solution' || isRoadmap || isLaunch || theme === 'hero') && (
          <g opacity="0.22">
            <ellipse
              cx="960"
              cy={isRoadmap ? '1140' : '1180'}
              rx="1080"
              ry="340"
              fill="none"
              stroke="#4F8CFF"
              strokeWidth="1.2"
            />
            <ellipse
              cx="960"
              cy={isRoadmap ? '1140' : '1180'}
              rx="780"
              ry="240"
              fill="none"
              stroke="#7BE7FF"
              strokeWidth="0.9"
              strokeDasharray="6 10"
            />
          </g>
        )}

        {/* Distant constellation paths */}
        {!isSplit && (
          <g stroke="#4F8CFF" strokeOpacity="0.09" strokeWidth="1" fill="none">
            <path d="M 140 210 L 360 150 L 580 230" />
            <path d="M 1340 180 L 1590 130 L 1780 245" />
            <path d="M 160 880 L 410 940 L 630 890" />
            <path d="M 1390 910 L 1640 850 L 1810 925" />
          </g>
        )}

        {/* Split divider subtle hairline on Slide 10 */}
        {isSplit && (
          <line
            x1="960"
            y1="140"
            x2="960"
            y2="920"
            stroke="#AEB9CC"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        )}

        {/* Subtle ambient particles */}
        {PARTICLES.map((p) =>
          reducedMotion ? (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.r}
              fill={p.id % 3 === 0 ? '#7BE7FF' : '#4F8CFF'}
              opacity={p.opacity}
            />
          ) : (
            <motion.circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.r}
              fill={p.id % 3 === 0 ? '#7BE7FF' : '#4F8CFF'}
              initial={{ opacity: p.opacity * 0.6 }}
              animate={{
                cx: [p.x, p.x + p.dx, p.x],
                cy: [p.y, p.y + p.dy, p.y],
                opacity: [p.opacity * 0.55, p.opacity, p.opacity * 0.55],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        )}

        {/* Vignette for projector readability */}
        <rect width="1920" height="1080" fill="url(#kafedra-vignette)" />
      </svg>
    </div>
  );
};
