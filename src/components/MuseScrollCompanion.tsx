import React, { useEffect, useRef, useState } from 'react';
import { computeMuseSvgPose } from '../lib/muse-svg-scroll';

/**
 * Interactive 3D-shaded SVG Muse mascot gliding smoothly along an unobtrusive
 * desktop scroll rail so it belongs natively to the design system and never
 * obscures mobile or desktop reading flow.
 */
export const MuseScrollCompanion: React.FC = () => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const figureRef = useRef<HTMLDivElement | null>(null);
  const armRef = useRef<SVGGElement | null>(null);
  const pupilsRef = useRef<SVGGElement | null>(null);
  const [clickedWave, setClickedWave] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let smoothScrollY = window.scrollY;
    let currentY = 96;
    let currentBob = 0;
    let currentTilt = 0;
    let currentWave = -10;
    let currentPupilY = 0;
    let currentOpacity = 0;
    let rafId: number | null = null;
    let lastTimeMs = performance.now();

    const applyDom = () => {
      if (railRef.current) {
        railRef.current.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0)`;
        railRef.current.style.opacity = currentOpacity.toFixed(3);
      }
      if (figureRef.current) {
        figureRef.current.style.transform = `translate3d(0, ${currentBob.toFixed(2)}px, 0) rotate(${currentTilt.toFixed(2)}deg)`;
      }
      if (armRef.current) {
        armRef.current.style.transform = `rotate(${currentWave.toFixed(2)}deg)`;
      }
      if (pupilsRef.current) {
        pupilsRef.current.style.transform = `translate3d(0, ${currentPupilY.toFixed(2)}px, 0)`;
      }
    };

    const tick = (nowMs: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (nowMs - lastTimeMs) / 1000));
      lastTimeMs = nowMs;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      if (reducedMotion) {
        const pose = computeMuseSvgPose({
          scrollY: window.scrollY,
          maxScroll,
          viewportHeight: window.innerHeight,
        });
        currentY = pose.translateYPx;
        currentBob = 0;
        currentTilt = 0;
        currentWave = -8;
        currentPupilY = pose.pupilOffsetY;
        currentOpacity = pose.opacity;
        applyDom();
        rafId = null;
        return;
      }

      const alpha = 1 - Math.exp(-10 * dt);
      smoothScrollY += (window.scrollY - smoothScrollY) * alpha;

      const target = computeMuseSvgPose({
        scrollY: smoothScrollY,
        maxScroll,
        viewportHeight: window.innerHeight,
      });

      const poseAlpha = 1 - Math.exp(-12 * dt);
      currentY += (target.translateYPx - currentY) * poseAlpha;
      currentBob += (target.bobYPx - currentBob) * poseAlpha;
      currentTilt += (target.tiltDeg - currentTilt) * poseAlpha;
      currentWave += (target.waveDeg - currentWave) * poseAlpha;
      currentPupilY += (target.pupilOffsetY - currentPupilY) * poseAlpha;
      currentOpacity += (target.opacity - currentOpacity) * poseAlpha;

      applyDom();

      const settled =
        Math.abs(window.scrollY - smoothScrollY) < 0.25 &&
        Math.abs(target.translateYPx - currentY) < 0.1 &&
        Math.abs(target.waveDeg - currentWave) < 0.1 &&
        Math.abs(target.opacity - currentOpacity) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        lastTimeMs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', scheduleFrame, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="muse-svg-companion"
      className="pointer-events-none fixed inset-y-0 right-5 z-30 hidden xl:block"
    >
      {/* Subtle vertical scroll rail */}
      <div className="absolute top-24 bottom-24 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#2F3BE8]/18 to-transparent" />

      <div
        ref={railRef}
        className="pointer-events-auto relative will-change-transform"
        style={{ opacity: 0 }}
      >
        <button
          type="button"
          tabIndex={-1}
          onClick={() => {
            setClickedWave((c) => c + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          title="Voltar ao topo"
          className="group block cursor-pointer rounded-2xl p-1 focus:outline-none"
        >
          <div
            ref={figureRef}
            key={clickedWave}
            className={`will-change-transform transition-transform duration-200 group-hover:scale-105 ${
              clickedWave > 0 ? 'animate-character-hop' : ''
            }`}
          >
            <svg
              width="76"
              height="92"
              viewBox="0 0 120 144"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_14px_20px_rgba(47,59,232,0.16)]"
            >
              <defs>
                <radialGradient id="museFur" cx="38%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#FFFDF8" />
                  <stop offset="55%" stopColor="#F4E3CE" />
                  <stop offset="100%" stopColor="#DFC2A0" />
                </radialGradient>
                <radialGradient id="museFace" cx="44%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="70%" stopColor="#FFEFE0" />
                  <stop offset="100%" stopColor="#F3CEB0" />
                </radialGradient>
                <linearGradient id="museHeadphone" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7C5CFF" />
                  <stop offset="55%" stopColor="#2F3BE8" />
                  <stop offset="100%" stopColor="#1B249E" />
                </linearGradient>
                <linearGradient id="museLaptop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5F7FF" />
                  <stop offset="65%" stopColor="#D6DDF2" />
                  <stop offset="100%" stopColor="#AEB8D9" />
                </linearGradient>
                <linearGradient id="museRim" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft floor shadow */}
              <ellipse cx="60" cy="134" rx="28" ry="6" fill="#2F3BE8" fillOpacity="0.14" />

              {/* Headphone band behind crown */}
              <path
                d="M27 52C27 29 42 15 60 15C78 15 93 29 93 52"
                stroke="url(#museHeadphone)"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <path
                d="M33 34C41 21 51 17 60 17C69 17 79 21 87 34"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Waving right arm */}
              <g ref={armRef} style={{ transformOrigin: '84px 72px' }}>
                <path
                  d="M84 72C94 65 104 53 102 43C100 35 90 36 86 45L78 64Z"
                  fill="url(#museFur)"
                  stroke="#DFC3A3"
                  strokeWidth="1"
                />
              </g>

              {/* Plush 3D body */}
              <rect x="26" y="22" width="68" height="98" rx="34" fill="url(#museFur)" />
              <rect x="28" y="24" width="64" height="94" rx="32" stroke="url(#museRim)" strokeWidth="1.5" />

              {/* Feet */}
              <ellipse cx="45" cy="123" rx="13" ry="8" fill="#E6CCB0" />
              <ellipse cx="75" cy="123" rx="13" ry="8" fill="#E6CCB0" />

              {/* Left arm holding 3D laptop */}
              <path d="M32 69C20 74 18 89 28 96C34 100 41 94 42 86L36 69Z" fill="url(#museFur)" />
              <g transform="rotate(-8 23 74)">
                <rect
                  x="23"
                  y="74"
                  width="17"
                  height="25"
                  rx="3.5"
                  fill="url(#museLaptop)"
                  stroke="#0E1442"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
                <path
                  d="M27.5 89L29.5 83L31.5 88.5L33.5 83L35.5 89"
                  stroke="#2F3BE8"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Face cushion */}
              <rect x="37" y="34" width="46" height="34" rx="17" fill="url(#museFace)" />

              {/* Rosy cheeks */}
              <ellipse cx="45" cy="57" rx="5.5" ry="3" fill="#F49A9A" fillOpacity="0.48" />
              <ellipse cx="75" cy="57" rx="5.5" ry="3" fill="#F49A9A" fillOpacity="0.48" />

              {/* Interactive scroll-tracking eyes & warm smile */}
              <g ref={pupilsRef}>
                <circle cx="49" cy="49" r="3.4" fill="#0E1442" />
                <circle cx="47.8" cy="47.6" r="1.2" fill="#FFFFFF" />
                <circle cx="71" cy="49" r="3.4" fill="#0E1442" />
                <circle cx="69.8" cy="47.6" r="1.2" fill="#FFFFFF" />
              </g>
              <path
                d="M55 56C57.5 59 62.5 59 65 56"
                stroke="#0E1442"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Sculpted 3D headphone ear cups */}
              <rect x="20" y="42" width="10" height="22" rx="5" fill="url(#museHeadphone)" />
              <rect x="22" y="45" width="2.5" height="16" rx="1.2" fill="#FFFFFF" fillOpacity="0.35" />
              <rect x="90" y="42" width="10" height="22" rx="5" fill="url(#museHeadphone)" />
              <rect x="95.5" y="45" width="2.5" height="16" rx="1.2" fill="#FFFFFF" fillOpacity="0.25" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
};
