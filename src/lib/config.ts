export type SiteConfig = {
  checkoutUrl: string;
  pixelId: string | null;
};

const CHECKOUT_PREFIX = 'https://pay.cakto.com.br/';
export const DEFAULT_PREVIEW_CHECKOUT_URL = 'https://pay.cakto.com.br/rdqtjot_1436132';

export const readConfig = (env: Record<string, string | undefined>): SiteConfig => {
  const rawCheckoutUrl = env.VITE_CAKTO_CHECKOUT_URL?.trim() ?? '';
  if (rawCheckoutUrl && !rawCheckoutUrl.startsWith(CHECKOUT_PREFIX)) {
    throw new Error(`VITE_CAKTO_CHECKOUT_URL precisa começar com ${CHECKOUT_PREFIX}`);
  }
  const checkoutUrl = rawCheckoutUrl || DEFAULT_PREVIEW_CHECKOUT_URL;
  const pixelId = env.VITE_META_PIXEL_ID?.trim() || null;
  return { checkoutUrl, pixelId };
};
