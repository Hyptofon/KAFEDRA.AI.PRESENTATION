import { SLIDES, TOTAL_SLIDES } from './slidesConfig';

export interface SlideTimelineSpec {
  slideId: number;
  /**
   * Millisecond offsets (from scene start) at which each stage (0..totalStages-1) activates.
   * Stage 0 always starts at 0ms.
   */
  stageCuesMs: readonly number[];
  /** Total duration of the primary cinematic choreography before settling into ambient idle */
  totalDurationMs: number;
}

/**
 * Carefully directed per-slide automatic cinematic timelines.
 * Standard scenes run ~6-10s; complex technical scenes (Capabilities, Architecture,
 * Knowledge Base, Testing) run ~11-13s so every character action, document
 * transformation, and data flow reads clearly while the presenter speaks.
 */
export const SLIDE_TIMELINES: readonly SlideTimelineSpec[] = [
  // Slide 01 — Kafedra.AI (4 stages)
  { slideId: 1, stageCuesMs: [0, 1100, 2600, 4400], totalDurationMs: 6000 },
  // Slide 02 — The Problem (5 stages)
  { slideId: 2, stageCuesMs: [0, 1600, 3400, 5300, 7600], totalDurationMs: 9200 },
  // Slide 03 — Our Solution (5 stages)
  { slideId: 3, stageCuesMs: [0, 1500, 3200, 5200, 6900], totalDurationMs: 8400 },
  // Slide 04 — Meet Our Team (4 stages)
  { slideId: 4, stageCuesMs: [0, 2000, 4100, 6200], totalDurationMs: 7800 },
  // Slide 05 — Core Capabilities (7 stages)
  { slideId: 5, stageCuesMs: [0, 1800, 3500, 5200, 6900, 8600, 10400], totalDurationMs: 12000 },
  // Slide 06 — System Architecture (7 stages)
  { slideId: 6, stageCuesMs: [0, 1500, 3100, 4800, 6600, 8400, 10200], totalDurationMs: 12500 },
  // Slide 07 — Knowledge Base (7 stages)
  { slideId: 7, stageCuesMs: [0, 1600, 3300, 5200, 7100, 9000, 10900], totalDurationMs: 13000 },
  // Slide 08 — AI Instructions (4 stages)
  { slideId: 8, stageCuesMs: [0, 1500, 3600, 6900], totalDurationMs: 9400 },
  // Slide 09 — Testing and Reliability (6 stages)
  { slideId: 9, stageCuesMs: [0, 1600, 3600, 5700, 7900, 9700], totalDurationMs: 11500 },
  // Slide 10 — Benefits and Risks (6 stages)
  { slideId: 10, stageCuesMs: [0, 1700, 3400, 5100, 6800, 8500], totalDurationMs: 10000 },
  // Slide 11 — Conclusion & Future Development (5 stages)
  { slideId: 11, stageCuesMs: [0, 1800, 3500, 5200, 6900], totalDurationMs: 8500 },
  // Slide 12 — Let's See Kafedra.AI in Action (4 stages)
  { slideId: 12, stageCuesMs: [0, 1400, 3100, 4900], totalDurationMs: 6600 },
] as const;

export function getSlideTimeline(slideIndex: number): SlideTimelineSpec {
  const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, slideIndex));
  return SLIDE_TIMELINES[clamped];
}

/**
 * Pure deterministic lookup: given a slide index and elapsed milliseconds since
 * the scene timeline started, returns the active stage index (0..totalStages-1).
 */
export function resolveStageAtElapsedMs(slideIndex: number, elapsedMs: number): number {
  const timeline = getSlideTimeline(slideIndex);
  const cues = timeline.stageCuesMs;
  if (elapsedMs <= 0) return 0;

  let active = 0;
  for (let i = 0; i < cues.length; i += 1) {
    if (elapsedMs >= cues[i]) {
      active = i;
    } else {
      break;
    }
  }
  return active;
}

export function isTimelineComplete(slideIndex: number, elapsedMs: number): boolean {
  const timeline = getSlideTimeline(slideIndex);
  return elapsedMs >= timeline.totalDurationMs;
}

export function getSlideFinalStage(slideIndex: number): number {
  const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, slideIndex));
  return SLIDES[clamped].totalStages - 1;
}
