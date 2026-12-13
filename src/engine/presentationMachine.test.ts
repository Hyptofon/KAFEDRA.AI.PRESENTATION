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
  nextStep,
  prevSlide,
  prevStep,
  replaySlide,
} from './presentationMachine';
import { STAGE_HEIGHT, STAGE_WIDTH, computeStageTransform } from './stageMath';

test('presentation contains exactly 12 slides in mandated order', () => {
  assert.equal(TOTAL_SLIDES, 12);
  assert.equal(SLIDES[0].title, 'Kafedra.AI');
  assert.equal(SLIDES[1].title, 'The Problem');
  assert.equal(SLIDES[2].title, 'Our Solution');
  assert.equal(SLIDES[3].title, 'Meet Our Team');
  assert.equal(SLIDES[4].title, 'Core Capabilities');
  assert.equal(SLIDES[5].title, 'System Architecture');
  assert.equal(SLIDES[6].title, 'Knowledge Base');
  assert.equal(SLIDES[7].title, 'AI Instructions');
  assert.equal(SLIDES[8].title, 'Testing and Reliability');
  assert.equal(SLIDES[9].title, 'Benefits and Risks');
  assert.equal(SLIDES[10].title, 'Conclusion & Future Development');
  assert.equal(SLIDES[11].title, "Let's See Kafedra.AI in Action");

  for (const slide of SLIDES) {
    assert.equal(slide.stageLabels.length, slide.totalStages);
    assert.ok(slide.totalStages >= 4);
  }
});

test('nextStep advances through stages then moves to next slide stage 0', () => {
  let state = INITIAL_PRESENTATION_STATE;
  // Slide 1 has 4 stages (0..3)
  state = nextStep(state, 1000);
  assert.equal(state.slideIndex, 0);
  assert.equal(state.stageIndex, 1);

  state = nextStep(state, 2000);
  state = nextStep(state, 3000);
  assert.equal(state.slideIndex, 0);
  assert.equal(state.stageIndex, 3);

  // Next step moves to slide 2 stage 0
  state = nextStep(state, 4000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.stageIndex, 0);
  assert.equal(state.direction, 1);
});

test('prevStep restores completed state of previous slide when backing from stage 0', () => {
  let state = goToSlide(INITIAL_PRESENTATION_STATE, 2, 0, 1000);
  state = prevStep(state, 2000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.stageIndex, SLIDES[1].totalStages - 1);
  assert.equal(state.direction, -1);

  // Backing at slide 1 stage 0 stays safely at slide 1 stage 0
  const start = prevStep(INITIAL_PRESENTATION_STATE, 3000);
  assert.equal(start.slideIndex, 0);
  assert.equal(start.stageIndex, 0);
});

test('direct slide navigation, home, end, and replay behave deterministically', () => {
  let state = nextSlide(INITIAL_PRESENTATION_STATE, 1000);
  assert.equal(state.slideIndex, 1);
  assert.equal(state.stageIndex, 0);

  state = goToLast(state, 2000);
  assert.equal(state.slideIndex, 11);
  assert.equal(state.stageIndex, 0);

  // Advancing past last stage of slide 12 stays at slide 12 final stage
  for (let i = 0; i < 10; i++) {
    state = nextStep(state, 3000 + i * 200);
  }
  assert.equal(state.slideIndex, 11);
  assert.equal(state.stageIndex, SLIDES[11].totalStages - 1);
  assert.equal(getOverallProgress(state), 1);

  state = replaySlide(state, 6000);
  assert.equal(state.slideIndex, 11);
  assert.equal(state.stageIndex, 0);
  assert.equal(state.replayNonce, 1);

  state = prevSlide(state, 7000);
  assert.equal(state.slideIndex, 10);
  assert.equal(state.stageIndex, SLIDES[10].totalStages - 1);

  state = goToFirst(state, 8000);
  assert.equal(state.slideIndex, 0);
  assert.equal(state.stageIndex, 0);
});

test('navigation debounce prevents double-firing within threshold', () => {
  const state = nextStep(INITIAL_PRESENTATION_STATE, 1000);
  assert.equal(canAcceptNav(state, 1050), false);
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
