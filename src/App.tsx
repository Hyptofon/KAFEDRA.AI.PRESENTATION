/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_PRESENTATION_STATE,
  canAcceptNav,
  getOverallProgress,
  goToFirst,
  goToLast,
  goToSlide,
  nextSlide,
  nextStep,
  prevSlide,
  prevStep,
  replaySlide,
  type PresentationState,
} from './engine/presentationMachine';
import { PresentationStage } from './components/PresentationStage';
import { PresenterControls } from './components/PresenterControls';
import { SlideOverview } from './components/SlideOverview';

export default function App() {
  const [state, setState] = useState<PresentationState>(INITIAL_PRESENTATION_STATE);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [idleDimmed, setIdleDimmed] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const dispatchNav = useCallback(
    (updater: (prev: PresentationState, now: number) => PresentationState, bypassDebounce = false) => {
      const now = Date.now();
      setState((prev) => {
        if (!bypassDebounce && !canAcceptNav(prev, now)) return prev;
        return updater(prev, now);
      });
    },
    []
  );

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore fullscreen rejection in restricted iframes
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Ignore fullscreen exit rejection
      });
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Auto-dim presenter bar after 4.5s of pointer inactivity so the stage remains clean
  useEffect(() => {
    let timer = window.setTimeout(() => setIdleDimmed(true), 4500);
    const wake = () => {
      setIdleDimmed(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdleDimmed(true), 4500);
    };
    window.addEventListener('mousemove', wake);
    window.addEventListener('keydown', wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('keydown', wake);
    };
  }, []);

  // Full classroom presenter keyboard bindings
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;

      const target = event.target as HTMLElement | null;
      const isInteractiveTarget =
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'A');

      if (event.key === 'Escape') {
        if (overviewOpen) {
          event.preventDefault();
          setOverviewOpen(false);
        }
        return;
      }

      if (overviewOpen) return;

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          dispatchNav(nextStep);
          break;
        case ' ':
        case 'Enter':
          if (isInteractiveTarget) return;
          event.preventDefault();
          dispatchNav(nextStep);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          dispatchNav(prevStep);
          break;
        case 'PageDown':
          event.preventDefault();
          dispatchNav(nextSlide);
          break;
        case 'PageUp':
          event.preventDefault();
          dispatchNav(prevSlide);
          break;
        case 'Home':
          event.preventDefault();
          dispatchNav(goToFirst, true);
          break;
        case 'End':
          event.preventDefault();
          dispatchNav(goToLast, true);
          break;
        case 'f':
        case 'F':
          event.preventDefault();
          toggleFullscreen();
          break;
        case 'r':
        case 'R':
          event.preventDefault();
          dispatchNav(replaySlide, true);
          break;
        case 'h':
        case 'H':
          event.preventDefault();
          setControlsVisible((v) => !v);
          break;
        case 'o':
        case 'O':
          event.preventDefault();
          setOverviewOpen((v) => !v);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatchNav, overviewOpen, toggleFullscreen]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0B1020]">
      <PresentationStage
        slideIndex={state.slideIndex}
        stageIndex={state.stageIndex}
        direction={state.direction}
        replayNonce={state.replayNonce}
        reducedMotion={reducedMotion}
      />

      <PresenterControls
        slideIndex={state.slideIndex}
        stageIndex={state.stageIndex}
        progress={getOverallProgress(state)}
        visible={controlsVisible}
        idleDimmed={idleDimmed}
        isFullscreen={isFullscreen}
        reducedMotion={reducedMotion}
        onPrev={() => dispatchNav(prevStep, true)}
        onNext={() => dispatchNav(nextStep, true)}
        onSelectStage={(stageIdx) =>
          dispatchNav((prev, now) => goToSlide(prev, prev.slideIndex, stageIdx, now), true)
        }
        onReplay={() => dispatchNav(replaySlide, true)}
        onOpenOverview={() => setOverviewOpen(true)}
        onToggleFullscreen={toggleFullscreen}
        onToggleVisibility={() => setControlsVisible((v) => !v)}
        onToggleReducedMotion={() => setReducedMotion((m) => !m)}
      />

      <SlideOverview
        open={overviewOpen}
        currentSlideIndex={state.slideIndex}
        onSelectSlide={(idx) => dispatchNav((prev, now) => goToSlide(prev, idx, 0, now), true)}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}
