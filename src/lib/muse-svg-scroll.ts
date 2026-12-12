export type MuseSvgPoseInput = {
  scrollY: number;
  maxScroll: number;
  viewportHeight: number;
};

export type MuseSvgPose = {
  progress: number;
  translateYPx: number;
  tiltDeg: number;
  bobYPx: number;
  waveDeg: number;
  pupilOffsetY: number;
  opacity: number;
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/**
 * Computes scroll-linked animation transforms for the interactive SVG Muse companion
 * gliding along the desktop margin rail without obstructing page copy.
 */
export const computeMuseSvgPose = ({
  scrollY,
  maxScroll,
  viewportHeight,
}: MuseSvgPoseInput): MuseSvgPose => {
  const safeMax = Math.max(1, maxScroll);
  const progress = clamp(scrollY / safeMax, 0, 1);

  const railTop = 96;
  const railBottom = Math.max(railTop + 120, viewportHeight - 176);
  const translateYPx = railTop + (railBottom - railTop) * progress;

  const walkCycle = scrollY * 0.025;
  const bobYPx = -Math.abs(Math.sin(walkCycle)) * 6;
  const tiltDeg = Math.sin(walkCycle) * 4.5;
  const waveDeg = -10 + Math.sin(walkCycle * 1.4) * 14;
  const pupilOffsetY = (progress - 0.5) * 3.2;
  const opacity = clamp((scrollY - 60) / 160, 0, 1);

  return {
    progress,
    translateYPx,
    tiltDeg,
    bobYPx,
    waveDeg,
    pupilOffsetY,
    opacity,
  };
};
