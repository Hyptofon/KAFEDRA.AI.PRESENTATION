import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  LayoutGrid,
  Maximize,
  Minimize,
  EyeOff,
  Eye,
  Sparkles,
} from 'lucide-react';
import { SLIDES, TOTAL_SLIDES } from '../engine/slidesConfig';

interface PresenterControlsProps {
  slideIndex: number;
  stageIndex: number;
  progress: number;
  visible: boolean;
  idleDimmed: boolean;
  isFullscreen: boolean;
  reducedMotion: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectStage: (stageIdx: number) => void;
  onReplay: () => void;
  onOpenOverview: () => void;
  onToggleFullscreen: () => void;
  onToggleVisibility: () => void;
  onToggleReducedMotion: () => void;
}

export const PresenterControls: React.FC<PresenterControlsProps> = ({
  slideIndex,
  stageIndex,
  progress,
  visible,
  idleDimmed,
  isFullscreen,
  reducedMotion,
  onPrev,
  onNext,
  onSelectStage,
  onReplay,
  onOpenOverview,
  onToggleFullscreen,
  onToggleVisibility,
  onToggleReducedMotion,
}) => {
  const slide = SLIDES[slideIndex];
  const isAtStart = slideIndex === 0 && stageIndex === 0;
  const isAtEnd = slideIndex === TOTAL_SLIDES - 1 && stageIndex === slide.totalStages - 1;

  return (
    <>
      {/* Subtle full-width progress bar pinned to bottom edge */}
      <div
        className="pointer-events-none fixed bottom-0 inset-x-0 z-50 h-[3px] bg-[#151C2F]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#4F8CFF] to-[#7BE7FF] transition-all duration-300"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* When hidden via H key, provide a subtle corner reveal button */}
      {!visible && (
        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label="Show presenter controls (H)"
          title="Show controls (H)"
          className="fixed bottom-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-[#4F8CFF]/30 bg-[#151C2F]/80 text-[#AEB9CC] opacity-40 hover:opacity-100 hover:text-[#F4F7FB] transition-opacity cursor-pointer"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {visible && (
        <nav
          aria-label="Presentation controls"
          className={`fixed bottom-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-2xl border border-[#4F8CFF]/28 bg-[#0B1020]/88 px-4 py-2 backdrop-blur-md shadow-2xl transition-opacity duration-300 ${
            idleDimmed ? 'opacity-45 hover:opacity-100' : 'opacity-100'
          }`}
        >
          {/* Prev / Next */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrev}
              disabled={isAtStart}
              aria-label="Previous stage or slide"
              title="Previous (Left Arrow)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#F4F7FB] transition-colors hover:bg-[#1B2440] disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={isAtEnd}
              aria-label="Next stage or slide"
              title="Next (Right Arrow / Space)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#F4F7FB] transition-colors hover:bg-[#1B2440] disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="h-5 w-px bg-[#4F8CFF]/25" aria-hidden="true" />

          {/* Slide Counter & Stage Pips */}
          <div className="flex items-center gap-3.5 px-1">
            <span className="font-mono text-sm font-bold text-[#7BE7FF] tabular-nums whitespace-nowrap">
              {slide.numberLabel} / {TOTAL_SLIDES}
            </span>
            <span className="hidden md:inline text-sm font-medium text-[#F4F7FB] whitespace-nowrap max-w-[210px] truncate">
              {slide.title}
            </span>

            {/* Stage indicators within current slide */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Scene stages">
              {slide.stageLabels.map((stageLabel, idx) => (
                <button
                  key={stageLabel}
                  type="button"
                  onClick={() => onSelectStage(idx)}
                  aria-label={`Stage ${idx + 1}: ${stageLabel}`}
                  title={`Stage ${idx + 1}: ${stageLabel}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === stageIndex
                      ? 'w-5 bg-[#7BE7FF]'
                      : idx < stageIndex
                        ? 'w-2 bg-[#4F8CFF]'
                        : 'w-2 bg-[#AEB9CC]/30 hover:bg-[#AEB9CC]/60'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="h-5 w-px bg-[#4F8CFF]/25" aria-hidden="true" />

          {/* Utility Presenter Actions */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay current slide (R)"
              title="Replay scene (R)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#AEB9CC] transition-colors hover:bg-[#1B2440] hover:text-[#F4F7FB] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenOverview}
              aria-label="Open 12-slide overview (O)"
              title="Slide overview (O)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#AEB9CC] transition-colors hover:bg-[#1B2440] hover:text-[#F4F7FB] cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-label={reducedMotion ? 'Enable full motion' : 'Enable reduced motion'}
              title={reducedMotion ? 'Reduced motion ON' : 'Toggle reduced motion'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-[#1B2440] cursor-pointer ${
                reducedMotion ? 'text-[#F5B841]' : 'text-[#AEB9CC] hover:text-[#F4F7FB]'
              }`}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
              title="Fullscreen (F)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#AEB9CC] transition-colors hover:bg-[#1B2440] hover:text-[#F4F7FB] cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleVisibility}
              aria-label="Hide presenter controls (H)"
              title="Hide controls (H)"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#AEB9CC] transition-colors hover:bg-[#1B2440] hover:text-[#F4F7FB] cursor-pointer"
            >
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </>
  );
};
