const PIXEL_SCRIPT_URL = 'https://connect.facebook.net/en_US/fbevents.js';

export type PixelWindow = Window & { fbq?: (...args: unknown[]) => void; _fbq?: unknown };

type FbqQueueFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: (...args: unknown[]) => void;
  loaded: boolean;
  version: string;
};

export const loadPixel = (pixelId: string, win: PixelWindow, doc: Document): void => {
  const id = pixelId.trim();
  if (!id || win.fbq) {
    return;
  }

  const fbq: FbqQueueFn = (...args: unknown[]) => {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  win.fbq = fbq;
  win._fbq ??= fbq;

  if (!doc.querySelector(`script[src="${PIXEL_SCRIPT_URL}"]`)) {
    const script = doc.createElement('script');
    script.async = true;
    script.src = PIXEL_SCRIPT_URL;
    (doc.head ?? doc.documentElement)?.appendChild(script);
  }

  fbq('init', id);
  fbq('track', 'PageView');
};

export const trackPixelEvent = (
  event: 'ViewContent' | 'InitiateCheckout',
  win: PixelWindow,
  params?: Record<string, unknown>,
): void => {
  if (!win.fbq) {
    return;
  }
  if (params) {
    win.fbq('track', event, params);
  } else {
    win.fbq('track', event);
  }
};

export const trackCustomPixelEvent = (
  event: 'QuizStart' | 'QuizStep',
  win: PixelWindow,
  params?: Record<string, unknown>,
): void => {
  if (!win.fbq) {
    return;
  }
  win.fbq('trackCustom', event, params ?? {});
};
