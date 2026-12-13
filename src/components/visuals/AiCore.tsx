import React from 'react';
import { motion } from 'motion/react';

export type AiCoreMode = 'dormant' | 'activating' | 'active' | 'pulsing' | 'instructed' | 'launch';

interface AiCoreProps {
  size?: number;
  mode?: AiCoreMode;
  activeRulesCount?: number;
  reducedMotion?: boolean;
  label?: string;
  className?: string;
}

export const AiCore: React.FC<AiCoreProps> = ({
  size = 220,
  mode = 'active',
  activeRulesCount = 0,
  reducedMotion = false,
  label,
  className = '',
}) => {
  const isDormant = mode === 'dormant';
  const isLaunch = mode === 'launch';
  const showRulesRing = mode === 'instructed' || activeRulesCount > 0;

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient core aura */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-22%] rounded-full"
        animate={
          reducedMotion
            ? { opacity: isDormant ? 0.25 : 0.7 }
            : {
                scale: isDormant ? [0.92, 0.98, 0.92] : isLaunch ? [0.96, 1.09, 0.96] : [0.96, 1.04, 0.96],
                opacity: isDormant ? [0.22, 0.35, 0.22] : [0.58, 0.85, 0.58],
              }
        }
        transition={{ duration: isLaunch ? 3.2 : 4.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle, rgba(123,231,255,0.28) 0%, rgba(79,140,255,0.18) 38%, rgba(11,16,32,0) 72%)',
        }}
      />

      <svg
        viewBox="0 0 240 240"
        width={size}
        height={size}
        className="relative z-10 overflow-visible"
        role="img"
        aria-label={label ?? 'Kafedra.AI Core'}
      >
        <defs>
          <radialGradient id="core-nucleus-grad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#E6FAFF" />
            <stop offset="35%" stopColor="#7BE7FF" />
            <stop offset="72%" stopColor="#4F8CFF" />
            <stop offset="100%" stopColor="#1B2440" />
          </radialGradient>
          <linearGradient id="core-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7BE7FF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#4F8CFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8D7CFF" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="core-facet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7BE7FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#151C2F" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Outer technical calibration ring */}
        <g
          className={reducedMotion ? undefined : 'animate-slow-orbit'}
          style={{ transformOrigin: '120px 120px' }}
        >
          <circle
            cx="120"
            cy="120"
            r="106"
            fill="none"
            stroke="url(#core-ring-grad)"
            strokeWidth="1.4"
            strokeDasharray="18 10 4 10"
            opacity={isDormant ? 0.3 : 0.72}
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 120 + Math.cos(rad) * 106;
            const y = 120 + Math.sin(rad) * 106;
            return (
              <circle
                key={deg}
                cx={x}
                cy={y}
                r={deg % 120 === 0 ? 3.5 : 2}
                fill={deg % 120 === 0 ? '#7BE7FF' : '#4F8CFF'}
                opacity={isDormant ? 0.35 : 0.9}
              />
            );
          })}
        </g>

        {/* Instruction Layer Ring (6 segments for Slide 8 rules) */}
        {showRulesRing && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((seg) => {
              const isLit = seg < activeRulesCount;
              const startAngle = -90 + seg * 60 + 5;
              const endAngle = startAngle + 50;
              const r = 93;
              const x1 = 120 + r * Math.cos((startAngle * Math.PI) / 180);
              const y1 = 120 + r * Math.sin((startAngle * Math.PI) / 180);
              const x2 = 120 + r * Math.cos((endAngle * Math.PI) / 180);
              const y2 = 120 + r * Math.sin((endAngle * Math.PI) / 180);
              return (
                <motion.path
                  key={seg}
                  d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                  fill="none"
                  stroke={isLit ? '#7BE7FF' : '#4F8CFF'}
                  strokeWidth={isLit ? 4.2 : 1.8}
                  strokeLinecap="round"
                  initial={false}
                  animate={{ opacity: isLit ? 0.95 : 0.22 }}
                  transition={{ duration: 0.35 }}
                />
              );
            })}
          </g>
        )}

        {/* Counter-rotating architectural inner ring */}
        <g
          className={reducedMotion ? undefined : 'animate-slow-orbit-reverse'}
          style={{ transformOrigin: '120px 120px' }}
        >
          <circle
            cx="120"
            cy="120"
            r="79"
            fill="none"
            stroke="#4F8CFF"
            strokeWidth="1.6"
            strokeDasharray="34 14"
            opacity={isDormant ? 0.28 : 0.78}
          />
          <polygon
            points="120,44 185,82 185,158 120,196 55,158 55,82"
            fill="none"
            stroke="#7BE7FF"
            strokeWidth="1"
            strokeOpacity={isDormant ? 0.16 : 0.42}
          />
        </g>

        {/* Geometric Knowledge Lattice */}
        <motion.g
          initial={false}
          animate={{
            scale: isDormant ? 0.86 : isLaunch ? 1.06 : 1,
            opacity: isDormant ? 0.55 : 1,
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '120px 120px' }}
        >
          {/* Outer faceted hexagon */}
          <polygon
            points="120,56 175,88 175,152 120,184 65,152 65,88"
            fill="url(#core-facet-grad)"
            stroke="#4F8CFF"
            strokeWidth="1.8"
          />

          {/* Neural internal struts */}
          <g stroke="#7BE7FF" strokeWidth="1.2" strokeOpacity="0.6">
            <line x1="120" y1="56" x2="120" y2="184" />
            <line x1="65" y1="88" x2="175" y2="152" />
            <line x1="175" y1="88" x2="65" y2="152" />
            <polygon
              points="120,76 158,98 158,142 120,164 82,142 82,98"
              fill="#151C2F"
              fillOpacity="0.65"
              stroke="#7BE7FF"
              strokeWidth="1.3"
            />
          </g>

          {/* Vertex nodes */}
          {[
            [120, 56],
            [175, 88],
            [175, 152],
            [120, 184],
            [65, 152],
            [65, 88],
          ].map(([vx, vy], idx) => (
            <circle key={idx} cx={vx} cy={vy} r="3.2" fill="#F4F7FB" stroke="#4F8CFF" strokeWidth="1.5" />
          ))}

          {/* Luminous central prism nucleus */}
          <motion.circle
            cx="120"
            cy="120"
            r={26}
            fill="url(#core-nucleus-grad)"
            style={{ transformOrigin: '120px 120px' }}
            animate={
              reducedMotion
                ? undefined
                : {
                    scale: mode === 'pulsing' || isLaunch ? [0.94, 1.11, 0.94] : [0.96, 1.05, 0.96],
                  }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Crisp inner Kafedra monogram diamond */}
          <polygon
            points="120,104 134,120 120,136 106,120"
            fill="#0B1020"
            fillOpacity="0.45"
            stroke="#F4F7FB"
            strokeWidth="1.6"
          />
          <circle cx="120" cy="120" r="4.5" fill="#F4F7FB" />
        </motion.g>

        {/* Expanding harmonic pulse ring */}
        {!reducedMotion && (mode === 'activating' || mode === 'pulsing' || isLaunch) && (
          <motion.circle
            cx="120"
            cy="120"
            r={62}
            fill="none"
            stroke="#7BE7FF"
            strokeWidth="1.5"
            style={{ transformOrigin: '120px 120px' }}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 2.0, opacity: 0 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </svg>

      {label && (
        <span className="mt-2 text-sm font-semibold tracking-wide text-[#7BE7FF]">
          {label}
        </span>
      )}
    </div>
  );
};
