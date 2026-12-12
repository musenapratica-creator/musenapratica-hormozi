import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { MobileOverlayState } from '../lib/mobile-overlay';

type MobileOverlaysProps = {
  overlayState: MobileOverlayState;
  consentPending: boolean;
  checkoutUrl: string;
  onCheckoutClick: () => void;
  onAcceptConsent: () => void;
  onRejectConsent: () => void;
};

export const MobileOverlays: React.FC<MobileOverlaysProps> = ({
  overlayState,
  consentPending,
  checkoutUrl,
  onCheckoutClick,
  onAcceptConsent,
  onRejectConsent,
}) => {
  return (
    <>
      {/* Slim Sticky Mobile CTA Bar (<768px, hidden in hero & offer) */}
      {overlayState.stickyVisible ? (
        <div
          data-testid="sticky-cta"
          className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#0E1442]/10 bg-white/95 px-4 py-2 shadow-[0_-10px_28px_rgba(77,67,116,0.12)] backdrop-blur-md md:hidden"
        >
          <div className="min-w-0">
            <p className="font-mono-tabular text-[11px] font-medium leading-none text-[#6B7094] line-through">
              R$ 275,00
            </p>
            <p className="mt-0.5 font-mono-tabular text-lg font-extrabold leading-none text-[#2F3BE8]">
              R$ 37,90
            </p>
          </div>

          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="sticky"
            onClick={onCheckoutClick}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#2F3BE8] px-4 py-2 text-sm font-bold text-white shadow-[0_8px_18px_rgba(47,59,232,0.24)] transition-colors duration-150 hover:bg-[#2733D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8]"
          >
            <span>Garantir acesso</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      ) : null}

      {/* LGPD Cookie Consent Banner */}
      {consentPending ? (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          data-testid="consent-banner"
          className={`clay-raised fixed inset-x-3 z-50 rounded-2xl p-3 transition-[bottom] duration-150 md:left-auto md:right-5 md:bottom-5 md:max-w-sm md:p-4 ${
            overlayState.consentBottomOffsetPx >= 80 ? 'bottom-[70px]' : 'bottom-2.5'
          }`}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-stretch md:gap-3">
            <p className="text-xs leading-snug text-[#4A4F72]">
              Usamos cookies para medir anúncios.{' '}
              <a href="/privacidade.html" className="font-bold text-[#2F3BE8] underline underline-offset-3">
                Privacidade
              </a>
              .
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onRejectConsent}
                className="min-h-[44px] whitespace-nowrap rounded-full border border-[#0E1442]/12 bg-[#F5F2FB] px-3 py-1.5 text-xs font-bold text-[#0E1442] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8]"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={onAcceptConsent}
                className="min-h-[44px] whitespace-nowrap rounded-full bg-[#2F3BE8] px-3 py-1.5 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#2733D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F3BE8]"
              >
                Aceitar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
