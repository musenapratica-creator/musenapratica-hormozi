import { useEffect, useMemo, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroDiagnosis } from './components/HeroDiagnosis';
import { ModelsStack } from './components/ModelsStack';
import { WhatsAppProof } from './components/WhatsAppProof';
import { OfferSection } from './components/OfferSection';
import { GuaranteeAndFaq } from './components/GuaranteeAndFaq';
import { MobileOverlays } from './components/MobileOverlays';
import { MuseScrollCompanion } from './components/MuseScrollCompanion';
import { QuizFunnel } from './components/QuizFunnel';
import {
  mapQuizObjectiveToLpProfile,
  shouldStartOnLandingPage,
  type QuizAnswers,
} from './data/quiz';
import { buildCheckoutUrl } from './lib/checkout-link';
import { readConfig } from './lib/config';
import { getConsent, setConsent, type ConsentStatus } from './lib/consent';
import { loadPixel, trackPixelEvent, type PixelWindow } from './lib/pixel';
import { QUIZ_PROFILES, resolveQuizProfile, type QuizProfileId } from './lib/quiz-profiles';
import { computeMobileOverlayState } from './lib/mobile-overlay';
import type { ModelCategory, ProofScenario } from './data/models';

const MOBILE_BREAKPOINT = 768;
const DEFAULT_QUIZ_PIXEL_ID = '1606082544561734';
const INITIATE_CHECKOUT_PARAMS = { value: 37.9, currency: 'BRL' };

export default function App() {
  const initialSearch = typeof window !== 'undefined' ? window.location.search : '';
  const initialProfile = useMemo(() => resolveQuizProfile(initialSearch), [initialSearch]);

  const [stage, setStage] = useState<'quiz' | 'lp'>(() =>
    shouldStartOnLandingPage(initialSearch) ? 'lp' : 'quiz',
  );
  const [currentSearch, setCurrentSearch] = useState<string>(initialSearch);
  const [profileId, setProfileId] = useState<QuizProfileId>(initialProfile.id);
  const [selectedCategory, setSelectedCategory] = useState<ModelCategory>(
    initialProfile.recommendedCategory,
  );
  const [activeProofId, setActiveProofId] = useState<ProofScenario['id']>(
    initialProfile.defaultProofId,
  );

  const [consent, setConsentState] = useState<ConsentStatus>(() =>
    typeof window !== 'undefined' ? getConsent(window.localStorage) : null,
  );
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const [offerVisible, setOfferVisible] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false,
  );

  const heroCtaRef = useRef<HTMLAnchorElement | null>(null);
  const offerRef = useRef<HTMLElement | null>(null);

  const siteConfig = useMemo(() => {
    try {
      return readConfig(import.meta.env);
    } catch (error) {
      console.error(error);
      return readConfig({});
    }
  }, []);

  const checkoutUrl = useMemo(
    () => buildCheckoutUrl(siteConfig.checkoutUrl, currentSearch),
    [siteConfig.checkoutUrl, currentSearch],
  );

  const activePixelId = siteConfig.pixelId ?? DEFAULT_QUIZ_PIXEL_ID;
  const activeProfile = QUIZ_PROFILES[profileId];

  const diagnosticContext = useMemo(() => {
    const params = new URLSearchParams(currentSearch);
    const tempo = params.get('tempo')?.trim() || undefined;
    const valor = params.get('valor')?.trim() || undefined;
    return { tempo, valor };
  }, [currentSearch]);

  const handleSelectProfile = (nextId: QuizProfileId) => {
    setProfileId(nextId);
    const nextConfig = QUIZ_PROFILES[nextId];
    setSelectedCategory(nextConfig.recommendedCategory);
    setActiveProofId(nextConfig.defaultProofId);
  };

  useEffect(() => {
    if (consent === 'granted' && activePixelId) {
      loadPixel(activePixelId, window as PixelWindow, document);
      if (stage === 'lp') {
        trackPixelEvent('ViewContent', window as PixelWindow);
      }
    }
  }, [consent, activePixelId, stage]);

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    if (stage !== 'lp' || typeof IntersectionObserver !== 'function') {
      return;
    }

    const heroTarget = heroCtaRef.current;
    const offerTarget = offerRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroTarget) {
            setHeroCtaVisible(entry.isIntersecting);
          } else if (entry.target === offerTarget) {
            setOfferVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.05 },
    );

    if (heroTarget) observer.observe(heroTarget);
    if (offerTarget) observer.observe(offerTarget);

    return () => observer.disconnect();
  }, [stage]);

  const handleQuizCompleteToLp = (answers: QuizAnswers) => {
    const mappedId = mapQuizObjectiveToLpProfile(answers.objetivo);
    handleSelectProfile(mappedId);

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('perfil', mappedId);
      if (answers.tempo) params.set('tempo', answers.tempo);
      if (answers.valor) params.set('valor', answers.valor);
      if (!params.get('src')) params.set('src', 'quiz');
      const nextSearch = `?${params.toString()}`;
      window.history.pushState({}, '', `${window.location.pathname}${nextSearch}`);
      setCurrentSearch(nextSearch);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setHeroCtaVisible(true);
    setOfferVisible(false);
    setStage('lp');
  };

  const handleCheckoutClick = () => {
    trackPixelEvent('InitiateCheckout', window as PixelWindow, INITIATE_CHECKOUT_PARAMS);
  };

  const handleAcceptConsent = () => {
    setConsent(window.localStorage, 'granted');
    setConsentState('granted');
  };

  const handleRejectConsent = () => {
    setConsent(window.localStorage, 'denied');
    setConsentState('denied');
  };

  const consentPending = consent === null;
  const overlayState =
    stage === 'lp'
      ? computeMobileOverlayState({
          heroCtaVisible,
          offerVisible,
          consentPending,
          isMobile,
        })
      : {
          stickyVisible: false,
          consentBottomOffsetPx: 12,
        };

  return (
    <>
      {stage === 'quiz' ? (
        <QuizFunnel onCompleteToLp={handleQuizCompleteToLp} consentPending={consentPending} />
      ) : (
        <div className="relative min-h-screen bg-[#FBF9FD] text-[#0E1442]">
          <MuseScrollCompanion />

          <div className="relative z-20">
            <TopBar checkoutUrl={checkoutUrl} onCheckoutClick={handleCheckoutClick} />
          </div>

          <main className="relative z-10">
            <HeroDiagnosis
              activeProfile={activeProfile}
              diagnosticContext={diagnosticContext}
              checkoutUrl={checkoutUrl}
              onCheckoutClick={handleCheckoutClick}
              heroCtaRef={heroCtaRef}
            />

            <ModelsStack
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              checkoutUrl={checkoutUrl}
              onCheckoutClick={handleCheckoutClick}
            />

            <WhatsAppProof activeProofId={activeProofId} onSelectProof={setActiveProofId} />

            <OfferSection
              diagnosticContext={diagnosticContext}
              checkoutUrl={checkoutUrl}
              onCheckoutClick={handleCheckoutClick}
              offerRef={offerRef}
            />

            <GuaranteeAndFaq />
          </main>
        </div>
      )}

      <MobileOverlays
        overlayState={overlayState}
        consentPending={consentPending}
        checkoutUrl={checkoutUrl}
        onCheckoutClick={handleCheckoutClick}
        onAcceptConsent={handleAcceptConsent}
        onRejectConsent={handleRejectConsent}
      />
    </>
  );
}
