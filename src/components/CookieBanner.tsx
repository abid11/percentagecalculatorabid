import { useEffect, useState } from 'react';

export const COOKIE_CONSENT_KEY = 'percentage_calc_cookie_consent_v1';
export type CookieConsentValue = 'accepted' | 'rejected';

interface CookieBannerProps {
  forceOpen: boolean;
  onCloseForceOpen: () => void;
  onNavigatePrivacy: () => void;
}

export function getStoredConsent(): CookieConsentValue | null {
  try {
    const val = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
    return null;
  } catch {
    return null;
  }
}

export function clearStoredConsent(): void {
  try {
    window.localStorage.removeItem(COOKIE_CONSENT_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function CookieBanner({ forceOpen, onCloseForceOpen, onNavigatePrivacy }: CookieBannerProps) {
  const [consent, setConsent] = useState<CookieConsentValue | null | undefined>(undefined);

  useEffect(() => {
    setConsent(getStoredConsent());
  }, []);

  const visible = forceOpen || consent === null;

  const handleChoice = (choice: CookieConsentValue) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setConsent(choice);
    onCloseForceOpen();
  };

  if (!visible || consent === undefined) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#CBD5E1] bg-[#FFFFFF]/98 px-4 py-3 shadow-lg backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
          We use localStorage for your calculation history and cookie choice. Optional advertising cookies are not active.{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePrivacy();
            }}
            className="font-medium text-[#0F4C81] underline underline-offset-2 hover:text-[#0B3A63]"
          >
            Read Privacy Policy
          </a>
          .
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="min-h-[44px] flex-1 sm:flex-none rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F1F4F8] cursor-pointer whitespace-nowrap"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="min-h-[44px] flex-1 sm:flex-none rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B3A63] cursor-pointer whitespace-nowrap"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
