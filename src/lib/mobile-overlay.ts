export type MobileOverlayInput = {
  heroCtaVisible: boolean;
  offerVisible: boolean;
  consentPending: boolean;
  isMobile: boolean;
};

export type MobileOverlayState = {
  stickyVisible: boolean;
  consentBottomOffsetPx: number;
};

/**
 * Garante que a barra fixa de CTA e o banner LGPD de cookies nunca se sobreponham no mobile.
 * Quando a barra fixa está visível (< 768px, fora do Hero e da Oferta), o banner de cookies
 * sobe com folga acima dela; quando o Hero CTA está visível, a barra fixa fica oculta.
 */
export const computeMobileOverlayState = ({
  heroCtaVisible,
  offerVisible,
  consentPending,
  isMobile,
}: MobileOverlayInput): MobileOverlayState => {
  if (!isMobile) {
    return {
      stickyVisible: false,
      consentBottomOffsetPx: 16,
    };
  }

  const stickyVisible = !heroCtaVisible && !offerVisible;

  if (!consentPending) {
    return {
      stickyVisible,
      consentBottomOffsetPx: 12,
    };
  }

  return {
    stickyVisible,
    consentBottomOffsetPx: stickyVisible ? 80 : 12,
  };
};
