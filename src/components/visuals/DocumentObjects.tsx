import React from 'react';
import { motion } from 'motion/react';

export type DocFormat = 'PDF' | 'DOCX' | 'XLSX' | 'TXT';

interface AcademicDocumentProps {
  format: DocFormat;
  title: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  highlighted?: boolean;
  scanning?: boolean;
  chunked?: boolean;
  muted?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
}

const FORMAT_ACCENTS: Record<DocFormat, { color: string; bg: string; border: string }> = {
  PDF: { color: '#7BE7FF', bg: 'rgba(79,140,255,0.14)', border: 'rgba(123,231,255,0.42)' },
  DOCX: { color: '#4F8CFF', bg: 'rgba(79,140,255,0.16)', border: 'rgba(79,140,255,0.46)' },
  XLSX: { color: '#34D399', bg: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.42)' },
  TXT: { color: '#AEB9CC', bg: 'rgba(174,185,204,0.10)', border: 'rgba(174,185,204,0.34)' },
};

const SIZE_CLASSES = {
  sm: 'w-[144px] p-3',
  md: 'w-[186px] p-4',
  lg: 'w-[228px] p-5',
};

export const AcademicDocument: React.FC<AcademicDocumentProps> = ({
  format,
  title,
  subtitle,
  size = 'md',
  highlighted = false,
  scanning = false,
  chunked = false,
  muted = false,
  interactive = false,
  onClick,
  className = '',
}) => {
  const accent = FORMAT_ACCENTS[format];

  const content = (
    <div
      className={`relative overflow-hidden rounded-xl border transition-all duration-300 ${SIZE_CLASSES[size]} ${
        interactive ? 'cursor-pointer hover:scale-[1.03] hover:border-[#7BE7FF]/70' : ''
      } ${className}`}
      style={{
        backgroundColor: highlighted ? '#1B2440' : '#151C2F',
        borderColor: highlighted ? accent.color : accent.border,
        opacity: muted ? 0.38 : 1,
        boxShadow: highlighted
          ? `0 0 28px ${accent.bg}, 0 12px 28px rgba(5,9,20,0.55)`
          : '0 10px 24px rgba(5,9,20,0.45)',
      }}
    >
      {/* Subtle corner fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-5 w-5"
        style={{
          background: `linear-gradient(225deg, #0B1020 50%, ${accent.border} 50%, ${accent.bg} 100%)`,
        }}
      />

      {/* Format header line */}
      <div className="flex items-center justify-between pr-4">
        <span
          className="font-mono text-xs font-semibold tracking-wider"
          style={{ color: accent.color }}
        >
          {format}
        </span>
        {subtitle && (
          <span className="text-[11px] text-[#AEB9CC] truncate max-w-[100px]">{subtitle}</span>
        )}
      </div>

      {/* Document title */}
      <div className="mt-1.5 text-left text-sm font-semibold leading-snug text-[#F4F7FB]">
        {title}
      </div>

      {/* Abstract structural interior (never fake university text) */}
      <div className="mt-3 space-y-1.5" aria-hidden="true">
        {format === 'XLSX' ? (
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="h-2.5 rounded-[2px]"
                style={{
                  backgroundColor:
                    idx < 3
                      ? 'rgba(52,211,153,0.34)'
                      : highlighted && idx % 3 === 1
                        ? 'rgba(123,231,255,0.38)'
                        : 'rgba(174,185,204,0.16)',
                }}
              />
            ))}
          </div>
        ) : chunked ? (
          <div className="space-y-1.5">
            <div className="rounded border border-[#4F8CFF]/40 bg-[#4F8CFF]/10 p-1.5">
              <div className="h-1.5 w-3/4 rounded bg-[#7BE7FF]/70" />
              <div className="mt-1 h-1 w-full rounded bg-[#AEB9CC]/35" />
            </div>
            <div className="rounded border border-[#7BE7FF]/35 bg-[#7BE7FF]/10 p-1.5">
              <div className="h-1.5 w-2/3 rounded bg-[#4F8CFF]/75" />
              <div className="mt-1 h-1 w-5/6 rounded bg-[#AEB9CC]/35" />
            </div>
          </div>
        ) : (
          <>
            <div className="h-2 w-4/5 rounded bg-[#F4F7FB]/25" />
            <div className="h-1.5 w-full rounded bg-[#AEB9CC]/22" />
            <div className="h-1.5 w-11/12 rounded bg-[#AEB9CC]/18" />
            <div
              className="h-1.5 w-3/4 rounded"
              style={{
                backgroundColor: highlighted ? 'rgba(123,231,255,0.55)' : 'rgba(174,185,204,0.18)',
              }}
            />
          </>
        )}
      </div>

      {/* Selective OCR scan beam */}
      {scanning && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#7BE7FF] to-transparent"
          initial={{ top: '8%' }}
          animate={{ top: ['8%', '92%', '8%'] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ boxShadow: '0 0 14px #7BE7FF' }}
        />
      )}
    </div>
  );

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Inspect ${format} document: ${title}`}
        className="text-left focus-visible:outline-2 focus-visible:outline-[#7BE7FF] rounded-xl"
      >
        {content}
      </button>
    );
  }

  return content;
};
