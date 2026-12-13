import { useCallback, useEffect, useRef, useState } from 'react';
import type { SlidePlayMode } from '../engine/presentationMachine';
import {
  getSlideFinalStage,
  isTimelineComplete,
  resolveStageAtElapsedMs,
} from '../engine/slideTimelines';

interface UseSlideTimelineOptions {
  slideIndex: number;
  playMode: SlidePlayMode;
  replayNonce: number;
  reducedMotion: boolean;
}

export interface SlideTimelinePlayback {
  stageIndex: number;
  isPlaying: boolean;
  /** Optional jump to a specific stage via HUD timeline pip without blocking slide nav */
  jumpToStage: (targetStage: number) => void;
}

/**
 * Coordinates automatic cinematic timeline playback for the active slide.
 * - First visit (`playMode === 'auto'`): smoothly advances through all cues via a single
 *   requestAnimationFrame clock, updating React state only on discrete cue crossings.
 * - Revisit (`playMode === 'completed'`) or reduced motion: resolves immediately to the
 *   completed stable composition.
 * - Cancels cleanly on slide navigation, replay, or unmount with zero timer leaks.
 */
export function useSlideTimeline({
  slideIndex,
  playMode,
  replayNonce,
  reducedMotion,
}: UseSlideTimelineOptions): SlideTimelinePlayback {
  const finalStage = getSlideFinalStage(slideIndex);
  const shouldAutoPlay = playMode === 'auto' && !reducedMotion;

  const [stageIndex, setStageIndex] = useState<number>(() => (shouldAutoPlay ? 0 : finalStage));
  const [isPlaying, setIsPlaying] = useState<boolean>(shouldAutoPlay);

  const rafRef = useRef<number | null>(null);
  const stageRef = useRef<number>(shouldAutoPlay ? 0 : finalStage);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    stopLoop();

    if (!shouldAutoPlay) {
      stageRef.current = finalStage;
      setStageIndex(finalStage);
      setIsPlaying(false);
      return;
    }

    stageRef.current = 0;
    setStageIndex(0);
    setIsPlaying(true);

    // Subtle lead-in so slide entrance transition hands off smoothly into scene choreography
    const leadInMs = slideIndex === 0 && replayNonce === 0 ? 120 : 220;
    const startedAt = performance.now() + leadInMs;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startedAt);
      const nextStage = resolveStageAtElapsedMs(slideIndex, elapsed);

      if (nextStage !== stageRef.current) {
        stageRef.current = nextStage;
        setStageIndex(nextStage);
      }

      if (isTimelineComplete(slideIndex, elapsed)) {
        if (stageRef.current !== finalStage) {
          stageRef.current = finalStage;
          setStageIndex(finalStage);
        }
        setIsPlaying(false);
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      stopLoop();
    };
  }, [slideIndex, playMode, replayNonce, reducedMotion, shouldAutoPlay, finalStage, stopLoop]);

  const jumpToStage = useCallback(
    (targetStage: number) => {
      stopLoop();
      const clamped = Math.max(0, Math.min(finalStage, targetStage));
      stageRef.current = clamped;
      setStageIndex(clamped);
      setIsPlaying(false);
    },
    [finalStage, stopLoop]
  );

  return { stageIndex, isPlaying, jumpToStage };
}
