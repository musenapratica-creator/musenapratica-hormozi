import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutUrl } from './checkout-link';
import { DEFAULT_PREVIEW_CHECKOUT_URL, readConfig } from './config';
import { CONSENT_STORAGE_KEY, getConsent, setConsent } from './consent';
import { computeMobileOverlayState } from './mobile-overlay';
import { getNextQuizProfileId, resolveQuizProfile } from './quiz-profiles';
import { computeMuseSvgPose } from './muse-svg-scroll';
import {
  buildBridgeText,
  mapQuizObjectiveToLpProfile,
  QUIZ_MEDIA,
  QUIZ_QUESTIONS,
  QUIZ_RESULT_PROFILES,
  shouldStartOnLandingPage,
} from '../data/quiz';
import { CATEGORY_PACKS, SHORT_FAQ, WHATSAPP_PROOFS } from '../data/models';

test('readConfig validates Cakto prefix and trims pixel ID', () => {
  const cfg = readConfig({
    VITE_CAKTO_CHECKOUT_URL: 'https://pay.cakto.com.br/abc123',
    VITE_META_PIXEL_ID: '  987654  ',
  });
  assert.equal(cfg.checkoutUrl, 'https://pay.cakto.com.br/abc123');
  assert.equal(cfg.pixelId, '987654');

  const fallback = readConfig({});
  assert.equal(fallback.checkoutUrl, 'https://pay.cakto.com.br/rdqtjot_1436132');
  assert.equal(fallback.checkoutUrl, DEFAULT_PREVIEW_CHECKOUT_URL);
  assert.equal(fallback.pixelId, null);

  assert.throws(() => {
    readConfig({ VITE_CAKTO_CHECKOUT_URL: 'https://checkout.outro.com/abc' });
  }, /pay\.cakto\.com\.br/);
});

test('buildCheckoutUrl preserves existing params and forwards UTM/src/sck without empties', () => {
  const base = 'https://pay.cakto.com.br/abc123?coupon=MUSE';
  const result = buildCheckoutUrl(
    base,
    '?utm_source=meta&utm_medium=&utm_campaign=vsl31&src=quiz&fbclid=xyz999',
  );
  assert.equal(
    result,
    'https://pay.cakto.com.br/abc123?coupon=MUSE&utm_source=meta&utm_campaign=vsl31&src=quiz',
  );

  assert.equal(buildCheckoutUrl('https://pay.cakto.com.br/abc123', ''), 'https://pay.cakto.com.br/abc123');
});

test('resolveQuizProfile maps ?perfil= slugs and cycles cleanly through all 5 profiles', () => {
  assert.equal(resolveQuizProfile('').id, 'geral');
  assert.equal(resolveQuizProfile('?perfil=compras').id, 'compras');
  assert.equal(resolveQuizProfile('?perfil=Neg%C3%B3cio').id, 'negocio');
  assert.equal(resolveQuizProfile('?perfil=vendas').id, 'negocio');
  assert.equal(resolveQuizProfile('?perfil=instagram').id, 'instagram');
  assert.equal(resolveQuizProfile('?perfil=viagem').id, 'rotina');
  assert.equal(resolveQuizProfile('?perfil=desconhecido').id, 'geral');

  assert.equal(getNextQuizProfileId('geral'), 'compras');
  assert.equal(getNextQuizProfileId('compras'), 'negocio');
  assert.equal(getNextQuizProfileId('negocio'), 'instagram');
  assert.equal(getNextQuizProfileId('instagram'), 'rotina');
  assert.equal(getNextQuizProfileId('rotina'), 'geral');
});

test('computeMobileOverlayState prevents cookie banner from overlapping sticky CTA or hero CTA', () => {
  const atHero = computeMobileOverlayState({
    heroCtaVisible: true,
    offerVisible: false,
    consentPending: true,
    isMobile: true,
  });
  assert.equal(atHero.stickyVisible, false);
  assert.equal(atHero.consentBottomOffsetPx, 12);

  const scrolledWithConsent = computeMobileOverlayState({
    heroCtaVisible: false,
    offerVisible: false,
    consentPending: true,
    isMobile: true,
  });
  assert.equal(scrolledWithConsent.stickyVisible, true);
  assert.ok(scrolledWithConsent.consentBottomOffsetPx >= 76);

  const atOffer = computeMobileOverlayState({
    heroCtaVisible: false,
    offerVisible: true,
    consentPending: true,
    isMobile: true,
  });
  assert.equal(atOffer.stickyVisible, false);

  const desktop = computeMobileOverlayState({
    heroCtaVisible: false,
    offerVisible: false,
    consentPending: true,
    isMobile: false,
  });
  assert.equal(desktop.stickyVisible, false);
});

test('getConsent and setConsent handle granted/denied state safely', () => {
  const map = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    key: () => null,
    get length() {
      return map.size;
    },
  } as Storage;

  assert.equal(getConsent(mockStorage), null);
  setConsent(mockStorage, 'granted');
  assert.equal(map.get(CONSENT_STORAGE_KEY), 'granted');
  assert.equal(getConsent(mockStorage), 'granted');
  setConsent(mockStorage, 'denied');
  assert.equal(getConsent(mockStorage), 'denied');
});

test('models dataset has 4 packs (20 total models), 3 real-book proofs, 4 FAQs, and zero banned terms', () => {
  assert.equal(CATEGORY_PACKS.length, 4);
  const totalModels = CATEGORY_PACKS.reduce((sum, pack) => sum + pack.includedModels.length, 0);
  assert.equal(totalModels, 20);
  assert.equal(WHATSAPP_PROOFS.length, 3);
  assert.equal(SHORT_FAQ.length, 4);

  const banned = [
    'oficial',
    'parceiro meta',
    'parceira da meta',
    'meta partner',
    'certificado pela meta',
    'ganhe r$',
    'renda extra garantida',
    'prospecta sozinho',
    'comandos secretos',
    'renda extra',
    'funcionário digital',
    'curso em vídeo',
    'aulas gravadas',
    'módulos em vídeo',
    'funcionario digital',
  ];

  const serialized = JSON.stringify({ CATEGORY_PACKS, WHATSAPP_PROOFS, SHORT_FAQ }).toLowerCase();
  for (const term of banned) {
    assert.equal(serialized.includes(term), false, `Found banned term: ${term}`);
  }
});

test('computeMuseSvgPose glides smoothly down scroll rail with wave, bob, and pupil tracking', () => {
  const top = computeMuseSvgPose({
    scrollY: 0,
    maxScroll: 2400,
    viewportHeight: 900,
  });
  const mid = computeMuseSvgPose({
    scrollY: 1200,
    maxScroll: 2400,
    viewportHeight: 900,
  });
  const bottom = computeMuseSvgPose({
    scrollY: 2400,
    maxScroll: 2400,
    viewportHeight: 900,
  });

  assert.equal(top.progress, 0);
  assert.equal(top.opacity, 0);
  assert.ok(mid.progress > 0.45 && mid.progress < 0.55);
  assert.equal(mid.opacity, 1);
  assert.ok(mid.translateYPx > top.translateYPx);
  assert.ok(bottom.translateYPx > mid.translateYPx);
  assert.ok(mid.bobYPx <= 0 && mid.bobYPx >= -6);
  assert.ok(Math.abs(mid.tiltDeg) <= 4.5);
  assert.ok(bottom.pupilOffsetY > top.pupilOffsetY);
});

test('quiz funnel maps all 5 questions, objective-to-LP profiles, VSL asset, and landing gate cleanly', () => {
  assert.equal(QUIZ_QUESTIONS.length, 5);
  assert.ok(QUIZ_MEDIA.vslVideo.endsWith('.mp4'));
  assert.ok(QUIZ_MEDIA.avatar.endsWith('.png'));

  assert.equal(mapQuizObjectiveToLpProfile('vender'), 'negocio');
  assert.equal(mapQuizObjectiveToLpProfile('economizar'), 'compras');
  assert.equal(mapQuizObjectiveToLpProfile('rotina'), 'rotina');
  assert.equal(mapQuizObjectiveToLpProfile('iniciante'), 'geral');

  assert.equal(resolveQuizProfile('?perfil=vender').id, 'negocio');
  assert.equal(resolveQuizProfile('?perfil=economizar').id, 'compras');

  assert.equal(shouldStartOnLandingPage(''), false);
  assert.equal(shouldStartOnLandingPage('?utm_source=meta'), false);
  assert.equal(shouldStartOnLandingPage('?perfil=compras'), true);
  assert.equal(shouldStartOnLandingPage('?autostart=1'), true);

  const genericBridge = buildBridgeText(QUIZ_RESULT_PROFILES.vender, { uso: 'generica' });
  assert.ok(genericBridge.includes('respostas saem genéricas'));
});
