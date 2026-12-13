import test from 'node:test';
import assert from 'node:assert/strict';
import { SLIDES, TOTAL_SLIDES } from './slidesConfig';
import {
  INITIAL_PRESENTATION_STATE,
  canAcceptNav,
  getOverallProgress,
  goToFirst,
  goToLast,
  goToSlide,
  nextSlide,
  prevSlide,
  replaySlide,
} from './presentationMachine';
import {
  SLIDE_TIMELINES,
  getSlideFinalStage,
  isTimelineComplete,
  resolveStageAtElapsedMs,
} from './slideTimelines';
import { STAGE_HEIGHT, STAGE_WIDTH, computeStageTransform } from './stageMath';

test('presentation contains exactly 12 slides and matching automatic timelines', () => {
  assert.equal(TOTAL_SLIDES, 12);
  assert.equal(SLIDE_TIMELINES.length, 12);

  for (let i = 0; i < TOTAL_SLIDES; i += 1) {
    const slide = SLIDES[i];
    const timeline = SLIDE_TIMELINES[i];
    assert.equal(timeline.slideId, slide.id);
    assert.equal(timeline.stageCuesMs.length, slide.totalStages);
    assert.equal(timeline.stageCuesMs[0], 0);
    // Strictly increasing cue timestamps within totalDurationMs
    for (let j = 1; j < timeline.stageCuesMs.length; j += 1) {
      assert.ok(timeline.stageCuesMs[j] > timeline.stageCuesMs[j - 1]);
    }
    assert.ok(timeline.totalDurationMs > timeline.stageCuesMs[timeline.stageCuesMs.length - 1]);
  }
});

test('one navigation press immediately transitions exactly one slide', () => {
  let state = INITIAL_PRESENTATION_STATE;
  assert.equal(state.slideIndex, 0);
  assert.equal(state.playMode, 'auto');

  // First visit to Slide 2 plays automatically
  state = nextSlide(state, 1000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.playMode, 'auto');
  assert.equal(state.direction, 1);

  // First visit to Slide 3 plays automatically
  state = nextSlide(state, 2000);
  assert.equal(state.slideIndex, 2);
  assert.equal(state.playMode, 'auto');

  // Returning to Slide 2 (already visited) shows completed final state by default
  state = prevSlide(state, 3000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.playMode, 'completed');
  assert.equal(state.direction, -1);

  // Pressing R replays current slide from the beginning in auto mode
  state = replaySlide(state, 4000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.playMode, 'auto');
  assert.equal(state.replayNonce, 1);
});

test('direct navigation, boundaries, Home, End, and progress work cleanly', () => {
  // Backing from Slide 1 stays at Slide 1
  const atStart = prevSlide(INITIAL_PRESENTATION_STATE, 1000);
  assert.equal(atStart.slideIndex, 0);

  // Jump to Slide 12 (unvisited) auto-plays
  let state = goToLast(INITIAL_PRESENTATION_STATE, 2000);
  assert.equal(state.slideIndex, 11);
  assert.equal(state.playMode, 'auto');
  assert.equal(getOverallProgress(state), 1);

  // Advancing past Slide 12 stays at Slide 12
  const pastEnd = nextSlide(state, 3000);
  assert.equal(pastEnd.slideIndex, 11);

  // Home returns to Slide 1 in completed state since Slide 1 was already visited
  state = goToFirst(state, 4000);
  assert.equal(state.slideIndex, 0);
  assert.equal(state.playMode, 'completed');

  // Explicit jump to unvisited Slide 6 auto-plays
  state = goToSlide(state, 5, 5000);
  assert.equal(state.slideIndex, 5);
  assert.equal(state.playMode, 'auto');
});

test('timeline elapsed resolver progresses smoothly across all stages and settles at final stage', () => {
  // Slide 06 Architecture has 7 stages (0..6)
  assert.equal(resolveStageAtElapsedMs(5, 0), 0);
  assert.equal(resolveStageAtElapsedMs(5, 1600), 1);
  assert.equal(resolveStageAtElapsedMs(5, 4900), 3);
  assert.equal(resolveStageAtElapsedMs(5, 10500), 6);
  assert.equal(resolveStageAtElapsedMs(5, 99999), getSlideFinalStage(5));

  assert.equal(isTimelineComplete(5, 5000), false);
  assert.equal(isTimelineComplete(5, 13000), true);
});

test('navigation debounce prevents accidental rapid double-triggers', () => {
  const state = nextSlide(INITIAL_PRESENTATION_STATE, 1000);
  assert.equal(canAcceptNav(state, 1060), false);
  assert.equal(canAcceptNav(state, 1200), true);
});

test('stage transform fits 1920x1080 cleanly across all target desktop resolutions', () => {
  const resolutions: [number, number][] = [
    [1920, 1080],
    [1600, 900],
    [1440, 900],
    [1366, 768],
    [1280, 720],
  ];

  for (const [w, h] of resolutions) {
    const t = computeStageTransform(w, h);
    assert.ok(t.scale > 0 && t.scale <= 1);
    assert.ok(t.renderedWidth <= w + 0.01);
    assert.ok(t.renderedHeight <= h + 0.01);
    assert.ok(Math.abs(t.renderedWidth / t.renderedHeight - STAGE_WIDTH / STAGE_HEIGHT) < 0.001);
    assert.ok(t.offsetX >= 0 && t.offsetY >= 0);
  }
});
