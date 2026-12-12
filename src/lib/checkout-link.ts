export const TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'src',
  'sck',
] as const;

export const buildCheckoutUrl = (baseUrl: string, pageSearch: string): string => {
  const url = new URL(baseUrl);
  const incoming = new URLSearchParams(pageSearch);

  for (const param of TRACKING_PARAMS) {
    const value = incoming.get(param)?.trim();
    if (value) {
      url.searchParams.set(param, value);
    }
  }

  if (url.searchParams.size === 0) {
    url.search = '';
  }

  return url.toString();
};
