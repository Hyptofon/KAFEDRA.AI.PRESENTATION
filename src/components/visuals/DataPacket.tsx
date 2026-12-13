import React from 'react';
import { motion } from 'motion/react';

interface DataConnectionProps {
  d: string;
  active?: boolean;
  dashed?: boolean;
  color?: string;
  packetColor?: string;
  duration?: number;
  delay?: number;
  reducedMotion?: boolean;
  showPacket?: boolean;
  strokeWidth?: number;
}

export const DataConnection: React.FC<DataConnectionProps> = ({
  d,
  active = true,
  dashed = false,
  color = '#4F8CFF',
  packetColor = '#7BE7FF',
  duration = 2.2,
  delay = 0,
  reducedMotion = false,
  showPacket = true,
  strokeWidth = 2.2,
}) => {
  return (
    <g>
      {/* Base structural route */}
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '11 11' : undefined}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: active ? (dashed ? 0.62 : 0.88) : 0.25 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Luminous traveling pulse overlay */}
      {active && showPacket && !reducedMotion && (
        <motion.path
          d={d}
          fill="none"
          stroke={packetColor}
          strokeWidth={strokeWidth + 1.4}
          strokeLinecap="round"
          strokeDasharray="18 220"
          initial={{ strokeDashoffset: 238, opacity: 0 }}
          animate={{ strokeDashoffset: [238, 0], opacity: [0, 1, 1, 0] }}
          transition={{
            duration,
            delay: delay + 0.25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
    </g>
  );
};
