import { SLIDES, TOTAL_SLIDES } from './slidesConfig';

export type SlidePlayMode = 'auto' | 'completed';

export interface PresentationState {
  /** Zero-based slide index (0..11) */
  slideIndex: number;
  /** Direction of last slide move for directional continuity transitions */
  direction: 1 | -1;
  /** Whether the current slide should auto-play its full cinematic timeline or show its completed final state */
  playMode: SlidePlayMode;
  /** Unique list of slide indices already visited during this session */
  visitedSlides: readonly number[];
  /** Monotonic counter incremented on replay so scenes cleanly restart from 0ms */
  replayNonce: number;
  /** Timestamp of last slide change to guard against accidental rapid double-triggers */
  lastNavAt: number;
}

export const INITIAL_PRESENTATION_STATE: PresentationState = {
  slideIndex: 0,
  direction: 1,
  playMode: 'auto',
  visitedSlides: [0],
  replayNonce: 0,
  lastNavAt: 0,
};

export const MIN_NAV_INTERVAL_MS = 140;

export function getSlideMaxStage(slideIndex: number): number {
  const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, slideIndex));
  return SLIDES[clamped].totalStages - 1;
}

export function canAcceptNav(
  state: PresentationState,
  nowMs: number,
  minIntervalMs = MIN_NAV_INTERVAL_MS
): boolean {
  if (minIntervalMs <= 0) return true;
  return nowMs - state.lastNavAt >= minIntervalMs;
}

function transitionToSlide(
  state: PresentationState,
  targetIndex: number,
  nowMs: number,
  forceAutoPlay = false
): PresentationState {
  const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
  if (clamped === state.slideIndex && !forceAutoPlay) {
    return state;
  }

  const alreadyVisited = state.visitedSlides.includes(clamped);
  const nextVisited = alreadyVisited ? state.visitedSlides : [...state.visitedSlides, clamped];
  const direction: 1 | -1 = clamped >= state.slideIndex ? 1 : -1;

  // First visit automatically plays full cinematic sequence; revisiting a viewed slide
  // displays its completed final state by default so the presenter never has to wait.
  const playMode: SlidePlayMode = forceAutoPlay ? 'auto' : alreadyVisited ? 'completed' : 'auto';

  return {
    ...state,
    slideIndex: clamped,
    direction,
    playMode,
    visitedSlides: nextVisited,
    replayNonce: forceAutoPlay ? state.replayNonce + 1 : state.replayNonce,
    lastNavAt: nowMs,
  };
}

/** One navigation action = one slide advance. Never stalls on internal animation stages. */
export function nextSlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  if (state.slideIndex >= TOTAL_SLIDES - 1) return state;
  return transitionToSlide(state, state.slideIndex + 1, nowMs, false);
}

/** One navigation action = one slide back. Restores completed final state for visited slides. */
export function prevSlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  if (state.slideIndex <= 0) return state;
  return transitionToSlide(state, state.slideIndex - 1, nowMs, false);
}

export function goToSlide(
  state: PresentationState,
  targetSlideIndex: number,
  nowMs = Date.now(),
  forceAutoPlay = false
): PresentationState {
  return transitionToSlide(state, targetSlideIndex, nowMs, forceAutoPlay);
}

export function goToFirst(state: PresentationState, nowMs = Date.now()): PresentationState {
  return transitionToSlide(state, 0, nowMs, false);
}

export function goToLast(state: PresentationState, nowMs = Date.now()): PresentationState {
  return transitionToSlide(state, TOTAL_SLIDES - 1, nowMs, false);
}

/** Replays the current slide's complete automatic animation sequence from the beginning. */
export function replaySlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  return {
    ...state,
    playMode: 'auto',
    replayNonce: state.replayNonce + 1,
    lastNavAt: nowMs,
  };
}

export function getOverallProgress(state: PresentationState): number {
  return Math.max(0, Math.min(1, (state.slideIndex + 1) / TOTAL_SLIDES));
}
