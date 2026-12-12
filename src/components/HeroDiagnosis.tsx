import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, Sparkles } from 'lucide-react';
import type { QuizProfileConfig } from '../lib/quiz-profiles';

type HeroDiagnosisProps = {
  activeProfile: QuizProfileConfig;
  diagnosticContext?: {
    tempo?: string;
    valor?: string;
  };
  checkoutUrl: string;
  onCheckoutClick: () => void;
  heroCtaRef: React.RefObject<HTMLAnchorElement | null>;
};

export const HeroDiagnosis: React.FC<HeroDiagnosisProps> = ({
  activeProfile,
  diagnosticContext,
  checkoutUrl,
  onCheckoutClick,
  heroCtaRef,
}) => {
  const [guideFailed, setGuideFailed] = useState(false);
  const [hopTrigger, setHopTrigger] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const haloParallaxRef = useRef<HTMLDivElement | null>(null);
  const guideParallaxRef = useRef<HTMLDivElement | null>(null);

  const pointerRef = useRef<{ mx: number; my: number }>({ mx: 0, my: 0 });
  const scrollYRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const applyParallax = () => {
      rafRef.current = null;
      const { mx, my } = pointerRef.current;
      const clampedScroll = Math.min(scrollYRef.current, 420);

      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(${(-mx * 14).toFixed(1)}px, ${(-my * 12 + clampedScroll * 0.06).toFixed(1)}px, 0)`;
      }
      if (haloParallaxRef.current) {
        haloParallaxRef.current.style.transform = `translate3d(${(mx * 10).toFixed(1)}px, ${(my * 8 - clampedScroll * 0.04).toFixed(1)}px, 0)`;
      }
      if (guideParallaxRef.current) {
        guideParallaxRef.current.style.transform = `perspective(950px) translate3d(${(mx * 18).toFixed(1)}px, ${(my * 12 - clampedScroll * 0.08).toFixed(1)}px, 0) rotateY(${(mx * 10).toFixed(2)}deg) rotateX(${(-my * 7).toFixed(2)}deg)`;
      }
    };

    const scheduleFrame = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(applyParallax);
      }
    };

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
      scheduleFrame();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const node = sectionRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    pointerRef.current = {
      mx: (event.clientX - rect.left) / rect.width - 0.5,
      my: (event.clientY - rect.top) / rect.height - 0.5,
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const { mx, my } = pointerRef.current;
        const clampedScroll = Math.min(scrollYRef.current, 420);

        if (bgParallaxRef.current) {
          bgParallaxRef.current.style.transform = `translate3d(${(-mx * 14).toFixed(1)}px, ${(-my * 12 + clampedScroll * 0.06).toFixed(1)}px, 0)`;
        }
        if (haloParallaxRef.current) {
          haloParallaxRef.current.style.transform = `translate3d(${(mx * 10).toFixed(1)}px, ${(my * 8 - clampedScroll * 0.04).toFixed(1)}px, 0)`;
        }
        if (guideParallaxRef.current) {
          guideParallaxRef.current.style.transform = `perspective(950px) translate3d(${(mx * 18).toFixed(1)}px, ${(my * 12 - clampedScroll * 0.08).toFixed(1)}px, 0) rotateY(${(mx * 10).toFixed(2)}deg) rotateX(${(-my * 7).toFixed(2)}deg)`;
        }
      });
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { mx: 0, my: 0 };
    const clampedScroll = Math.min(scrollYRef.current, 420);
    if (bgParallaxRef.current) {
      bgParallaxRef.current.style.transform = `translate3d(0px, ${(clampedScroll * 0.06).toFixed(1)}px, 0)`;
    }
    if (haloParallaxRef.current) {
      haloParallaxRef.current.style.transform = `translate3d(0px, ${(-clampedScroll * 0.04).toFixed(1)}px, 0)`;
    }
    if (guideParallaxRef.current) {
      guideParallaxRef.current.style.transform = `perspective(950px) translate3d(0px, ${(-clampedScroll * 0.08).toFixed(1)}px, 0)`;
    }
  };

  return (
    <section
      id="topo"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden px-4 pt-6 pb-9 sm:px-6 sm:pt-10 sm:pb-14 lg:py-16"
    >
      {/* Subtle light aurora background matching original reference */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="parallax-layer pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span className="animate-float-slow absolute -top-44 -left-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(169,150,255,0.28),transparent_70%)]" />
        <span className="animate-float-slow absolute top-6 right-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(130,185,255,0.26),transparent_72%)]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (Restored original hierarchy, zero lateralized tabs) */}
          <div className="text-left lg:col-span-6">
            <p className="text-xs font-bold text-[#2F3BE8] sm:text-sm" data-testid="diagnosis-label">
              {activeProfile.diagnosisLabel}
            </p>

            <h1 className="text-balance mt-2.5 text-[2.125rem] font-extrabold leading-[1.06] tracking-[-0.045em] text-[#0E1442] sm:text-5xl lg:text-[3.5rem]">
              {activeProfile.headlineLead}{' '}
              <span className="bg-gradient-to-r from-[#2F3BE8] via-[#6D4AFF] to-[#2F3BE8] bg-clip-text text-transparent">
                {activeProfile.headlineHighlight}
              </span>
            </h1>

            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#4A4F72] sm:mt-4 sm:text-lg">
              {activeProfile.subheadline}
            </p>

            {/* Personalized Quiz Diagnostic Anchor (Hormozi Value Equation ROI bridge) */}
            {diagnosticContext?.valor || diagnosticContext?.tempo ? (
              <div className="mt-3.5 rounded-2xl border border-[#2F3BE8]/18 bg-white/85 px-3.5 py-2.5 text-xs leading-snug text-[#4A4F72] shadow-xs sm:text-sm">
                <strong className="text-[#0E1442]">Seu diagnóstico:</strong>{' '}
                {diagnosticContext.tempo ? `recuperar ${diagnosticContext.tempo}` : 'parar de perder tempo'}
                {diagnosticContext.valor ? ` e destravar ${diagnosticContext.valor}` : ''} com um único investimento de{' '}
                <strong className="text-[#2F3BE8]">R$ 37,90</strong>.
              </div>
            ) : null}

            {/* Price Line */}
            <div className="mt-4 flex flex-wrap items-baseline gap-2.5 sm:mt-5">
              <span className="font-mono-tabular text-xs text-[#6B7094] line-through sm:text-sm">
                Valor total R$ 275,00
              </span>
              <strong className="font-mono-tabular text-3xl font-extrabold tracking-tight text-[#2F3BE8] sm:text-4xl">
                R$ 37,90
              </strong>
              <span className="text-xs font-semibold text-[#4A4F72] sm:text-sm">pagamento único</span>
            </div>

            {/* Primary CTA + Clean Secondary Anchor */}
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3">
              <a
                ref={heroCtaRef}
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero"
                onClick={onCheckoutClick}
                className="relative isolate inline-flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#2F3BE8] px-7 py-3.5 text-base font-bold text-white shadow-[0_14px_28px_rgba(47,59,232,0.24)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#2733D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] sm:w-auto"
              >
                <span>Liberar os 20 modelos agora</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="cta-shine-layer pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              </a>

              <a
                href="#antes-depois"
                className="clay-card inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold text-[#0E1442] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8] sm:w-auto"
              >
                <Play className="h-3.5 w-3.5 shrink-0 text-[#2F3BE8]" aria-hidden="true" />
                <span>Ver antes e depois real</span>
              </a>
            </div>

            {/* Quiet Unboxed Trust Line */}
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#4A4F72]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2F3BE8]" aria-hidden="true" />
                Teste 7 dias sem risco
              </span>
              <span aria-hidden="true">·</span>
              <span>Funciona no Muse grátis</span>
              <span aria-hidden="true">·</span>
              <span>Acesso imediato por e-mail</span>
            </div>
          </div>

          {/* Right Free-Floating 3D Mascot over Soft Radial Glow (No card frame, no orbiting rings) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex max-w-[380px] items-end justify-center sm:max-w-[440px]">
              <div
                ref={haloParallaxRef}
                aria-hidden="true"
                className="parallax-layer pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(205,192,255,0.45),rgba(202,226,255,0.28)_50%,transparent_75%)] blur-2xl"
              />

              <button
                type="button"
                onClick={() => setHopTrigger((prev) => prev + 1)}
                aria-label="Mascote 3D do guia Muse na Prática"
                className="group relative z-10 flex cursor-pointer items-end justify-center p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F3BE8]"
              >
                <div ref={guideParallaxRef} className="parallax-layer">
                  <div
                    key={hopTrigger}
                    className={hopTrigger > 0 ? 'animate-character-hop' : 'animate-character-breathe'}
                  >
                    {!guideFailed ? (
                      <img
                        src="/img/guia-hero.webp"
                        alt="Mascote 3D do e-book Muse na Prática acenando"
                        referrerPolicy="no-referrer"
                        onError={() => setGuideFailed(true)}
                        className="h-60 w-auto object-contain mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)] drop-shadow-[0_18px_20px_rgba(46,42,88,0.14)] transition-transform duration-200 group-hover:scale-[1.03] sm:h-76 lg:h-[360px]"
                      />
                    ) : (
                      <div className="clay-raised flex h-52 w-52 items-center justify-center rounded-3xl">
                        <Sparkles className="h-12 w-12 text-[#2F3BE8]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
