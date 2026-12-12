export const CONSENT_STORAGE_KEY = 'muse_consent_v1';

export type ConsentStatus = 'granted' | 'denied' | null;

export const getConsent = (storage: Storage | null | undefined): ConsentStatus => {
  if (!storage) return null;
  try {
    const value = storage.getItem(CONSENT_STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
};

export const setConsent = (storage: Storage | null | undefined, value: 'granted' | 'denied'): void => {
  if (!storage) return;
  try {
    storage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Storage unavailable in restricted browser context
  }
};
