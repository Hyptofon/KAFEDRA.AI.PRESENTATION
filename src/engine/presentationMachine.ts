import { SLIDES, TOTAL_SLIDES } from './slidesConfig';

export interface PresentationState {
  /** Zero-based index (0..11) */
  slideIndex: number;
  /** Zero-based stage within current slide (0..totalStages - 1) */
  stageIndex: number;
  /** Direction of last slide move for directional continuity transitions */
  direction: 1 | -1;
  /** Monotonic counter incremented on replay so scenes cleanly restart */
  replayNonce: number;
  /** Timestamp of last step change to guard against accidental rapid double-triggers */
  lastNavAt: number;
}

export const INITIAL_PRESENTATION_STATE: PresentationState = {
  slideIndex: 0,
  stageIndex: 0,
  direction: 1,
  replayNonce: 0,
  lastNavAt: 0,
};

export const MIN_NAV_INTERVAL_MS = 140;

export function getSlideMaxStage(slideIndex: number): number {
  const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, slideIndex));
  return SLIDES[clamped].totalStages - 1;
}

export function canAcceptNav(state: PresentationState, nowMs: number, minIntervalMs = MIN_NAV_INTERVAL_MS): boolean {
  if (minIntervalMs <= 0) return true;
  return nowMs - state.lastNavAt >= minIntervalMs;
}

export function nextStep(state: PresentationState, nowMs = Date.now()): PresentationState {
  const maxStage = getSlideMaxStage(state.slideIndex);
  if (state.stageIndex < maxStage) {
    return {
      ...state,
      stageIndex: state.stageIndex + 1,
      direction: 1,
      lastNavAt: nowMs,
    };
  }
  if (state.slideIndex < TOTAL_SLIDES - 1) {
    return {
      ...state,
      slideIndex: state.slideIndex + 1,
      stageIndex: 0,
      direction: 1,
      lastNavAt: nowMs,
    };
  }
  return state;
}

export function prevStep(state: PresentationState, nowMs = Date.now()): PresentationState {
  if (state.stageIndex > 0) {
    return {
      ...state,
      stageIndex: state.stageIndex - 1,
      direction: -1,
      lastNavAt: nowMs,
    };
  }
  if (state.slideIndex > 0) {
    const prevSlideIndex = state.slideIndex - 1;
    return {
      ...state,
      slideIndex: prevSlideIndex,
      // Restore completed readable state when returning to a previous slide
      stageIndex: getSlideMaxStage(prevSlideIndex),
      direction: -1,
      lastNavAt: nowMs,
    };
  }
  return state;
}

export function nextSlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  if (state.slideIndex >= TOTAL_SLIDES - 1) return state;
  return {
    ...state,
    slideIndex: state.slideIndex + 1,
    stageIndex: 0,
    direction: 1,
    lastNavAt: nowMs,
  };
}

export function prevSlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  if (state.slideIndex <= 0) return state;
  const target = state.slideIndex - 1;
  return {
    ...state,
    slideIndex: target,
    stageIndex: getSlideMaxStage(target),
    direction: -1,
    lastNavAt: nowMs,
  };
}

export function goToSlide(
  state: PresentationState,
  targetSlideIndex: number,
  targetStageIndex = 0,
  nowMs = Date.now()
): PresentationState {
  const clampedSlide = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetSlideIndex));
  const maxStage = getSlideMaxStage(clampedSlide);
  const clampedStage = Math.max(0, Math.min(maxStage, targetStageIndex));
  const direction: 1 | -1 = clampedSlide >= state.slideIndex ? 1 : -1;
  return {
    ...state,
    slideIndex: clampedSlide,
    stageIndex: clampedStage,
    direction,
    lastNavAt: nowMs,
  };
}

export function goToFirst(state: PresentationState, nowMs = Date.now()): PresentationState {
  return goToSlide(state, 0, 0, nowMs);
}

export function goToLast(state: PresentationState, nowMs = Date.now()): PresentationState {
  return goToSlide(state, TOTAL_SLIDES - 1, 0, nowMs);
}

export function replaySlide(state: PresentationState, nowMs = Date.now()): PresentationState {
  return {
    ...state,
    stageIndex: 0,
    replayNonce: state.replayNonce + 1,
    lastNavAt: nowMs,
  };
}

export function getOverallProgress(state: PresentationState): number {
  const totalSlideProgress = state.slideIndex + (state.stageIndex + 1) / SLIDES[state.slideIndex].totalStages;
  return Math.max(0, Math.min(1, totalSlideProgress / TOTAL_SLIDES));
}
