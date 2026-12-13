export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

export interface StageTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  renderedWidth: number;
  renderedHeight: number;
}

/**
 * Computes uniform contain-scaling for the 1920x1080 presentation canvas
 * so every slide fits cleanly without overflow or distortion on any desktop
 * or classroom projector resolution (1920x1080, 1600x900, 1440x900, 1366x768, 1280x720).
 */
export function computeStageTransform(viewportWidth: number, viewportHeight: number): StageTransform {
  const safeW = Math.max(320, viewportWidth);
  const safeH = Math.max(240, viewportHeight);
  const scale = Math.min(safeW / STAGE_WIDTH, safeH / STAGE_HEIGHT);
  const renderedWidth = STAGE_WIDTH * scale;
  const renderedHeight = STAGE_HEIGHT * scale;
  const offsetX = Math.floor((safeW - renderedWidth) / 2);
  const offsetY = Math.floor((safeH - renderedHeight) / 2);

  return {
    scale,
    offsetX,
    offsetY,
    renderedWidth,
    renderedHeight,
  };
}
