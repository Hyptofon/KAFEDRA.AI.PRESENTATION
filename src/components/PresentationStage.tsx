import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SLIDES } from '../engine/slidesConfig';
import { STAGE_HEIGHT, STAGE_WIDTH, computeStageTransform, type StageTransform } from '../engine/stageMath';
import { AtmosphericCanvas } from './visuals/AtmosphericCanvas';
import { Slide01Hero } from '../slides/Slide01Hero';
import { Slide02Problem } from '../slides/Slide02Problem';
import { Slide03Solution } from '../slides/Slide03Solution';
import { Slide04Team } from '../slides/Slide04Team';
import { Slide05Capabilities } from '../slides/Slide05Capabilities';
import { Slide06Architecture } from '../slides/Slide06Architecture';
import { Slide07KnowledgeBase } from '../slides/Slide07KnowledgeBase';
import { Slide08Instructions } from '../slides/Slide08Instructions';
import { Slide09Testing } from '../slides/Slide09Testing';
import { Slide10BenefitsRisks } from '../slides/Slide10BenefitsRisks';
import { Slide11Roadmap } from '../slides/Slide11Roadmap';
import { Slide12Launch } from '../slides/Slide12Launch';

interface PresentationStageProps {
  slideIndex: number;
  stageIndex: number;
  direction: 1 | -1;
  replayNonce: number;
  reducedMotion: boolean;
}

const SLIDE_COMPONENTS = [
  Slide01Hero,
  Slide02Problem,
  Slide03Solution,
  Slide04Team,
  Slide05Capabilities,
  Slide06Architecture,
  Slide07KnowledgeBase,
  Slide08Instructions,
  Slide09Testing,
  Slide10BenefitsRisks,
  Slide11Roadmap,
  Slide12Launch,
] as const;

function getSceneMotionVariants(slideIndex: number, direction: 1 | -1, reducedMotion: boolean) {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    };
  }

  // Meaningful continuity choreography tailored per scene relationship
  switch (slideIndex) {
    case 1: // 01 -> 02 Fragmentation zoom
      return {
        initial: { opacity: 0, scale: direction > 0 ? 1.07 : 0.94 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: direction > 0 ? 0.92 : 1.06 },
      };
    case 2: // 02 -> 03 Converge inward
      return {
        initial: { opacity: 0, scale: direction > 0 ? 0.92 : 1.06 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: direction > 0 ? 1.05 : 0.94 },
      };
    case 5: // 05 -> 06 Unfold into technical blueprint
    case 6: // 06 -> 07 Zoom deeper into Knowledge Base
      return {
        initial: { opacity: 0, scale: direction > 0 ? 0.91 : 1.09, y: direction > 0 ? 24 : -24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: direction > 0 ? 1.08 : 0.92, y: direction > 0 ? -24 : 24 },
      };
    case 11: // 11 -> 12 Final convergence into launch
      return {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.06 },
      };
    default:
      return {
        initial: { opacity: 0, x: direction * 72, scale: 0.98 },
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: direction * -72, scale: 0.98 },
      };
  }
}

export const PresentationStage: React.FC<PresentationStageProps> = ({
  slideIndex,
  stageIndex,
  direction,
  replayNonce,
  reducedMotion,
}) => {
  const [transform, setTransform] = useState<StageTransform>(() =>
    computeStageTransform(window.innerWidth, window.innerHeight)
  );

  useEffect(() => {
    const handleResize = () => {
      setTransform(computeStageTransform(window.innerWidth, window.innerHeight));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentSlide = SLIDES[slideIndex];
  const ActiveSlideComponent = SLIDE_COMPONENTS[slideIndex];
  const variants = getSceneMotionVariants(slideIndex, direction, reducedMotion);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden bg-[#0B1020]"
      data-testid="presentation-stage"
      data-slide-index={slideIndex}
      data-stage-index={stageIndex}
    >
      {/* Scaled 1920 x 1080 Reference Presentation Stage */}
      <div
        className="absolute origin-top-left overflow-hidden bg-[#0B1020] shadow-2xl"
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          left: transform.offsetX,
          top: transform.offsetY,
          transform: `scale(${transform.scale})`,
        }}
      >
        {/* Continuous slide-adaptive deep navy atmospheric layer */}
        <AtmosphericCanvas theme={currentSlide.theme} reducedMotion={reducedMotion} />

        {/* Continuity-choreographed scene transition container */}
        <AnimatePresence initial={false}>
          <motion.section
            key={`slide-${currentSlide.id}-replay-${replayNonce}`}
            aria-label={`Slide ${currentSlide.id} of ${SLIDES.length}: ${currentSlide.title}`}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={{
              duration: reducedMotion ? 0.12 : 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 z-10 h-full w-full"
          >
            <ActiveSlideComponent
              stage={stageIndex}
              reducedMotion={reducedMotion}
              replayNonce={replayNonce}
            />
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  );
};
