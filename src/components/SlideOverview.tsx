import React from 'react';
import { X } from 'lucide-react';
import { SLIDES, TOTAL_SLIDES } from '../engine/slidesConfig';

interface SlideOverviewProps {
  open: boolean;
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverview: React.FC<SlideOverviewProps> = ({
  open,
  currentSlideIndex,
  onSelectSlide,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation slide overview"
      className="fixed inset-0 z-[60] flex flex-col bg-[#0B1020]/94 backdrop-blur-lg p-8 md:p-12 overflow-y-auto"
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between border-b border-[#4F8CFF]/25 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-[#F4F7FB]">Kafedra.AI — Slide Overview</h2>
          <p className="mt-1 text-sm text-[#AEB9CC]">
            {TOTAL_SLIDES} slides · Arrows / Space / Enter: change slide · Scenes animate automatically · R replay · F fullscreen · H hide controls
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close slide overview"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4F8CFF]/35 bg-[#151C2F] text-[#F4F7FB] hover:bg-[#1B2440] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-[1320px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentSlideIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer min-h-[144px] ${
                isCurrent
                  ? 'border-[#7BE7FF] bg-[#1B2440] shadow-xl'
                  : 'border-[#4F8CFF]/25 bg-[#151C2F]/90 hover:border-[#4F8CFF]/65'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className={isCurrent ? 'text-[#7BE7FF] font-bold' : 'text-[#4F8CFF]'}>
                    SLIDE {slide.numberLabel}
                  </span>
                  <span className="text-[#AEB9CC] tabular-nums">{slide.totalStages} stages</span>
                </div>
                <div className="mt-2.5 text-lg font-bold text-[#F4F7FB] leading-snug">
                  {slide.title}
                </div>
                <div className="mt-1 text-xs text-[#AEB9CC] line-clamp-2">{slide.subtitle}</div>
              </div>
              {isCurrent && (
                <div className="mt-3 text-xs font-semibold text-[#7BE7FF]">Current slide</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
