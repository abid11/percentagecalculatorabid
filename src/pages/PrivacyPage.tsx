import { useMemo, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { clearStoredConsent, getStoredConsent } from '../components/CookieBanner';
import { HISTORY_STORAGE_KEY } from '../lib/calculator';
import { CONTACT_EMAIL, LAST_UPDATED, SITE_NAME, SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface PrivacyPageProps {
  onNavigate: (to: string) => void;
  onOpenCookieSettings: () => void;
}

export function PrivacyPage({ onNavigate, onOpenCookieSettings }: PrivacyPageProps) {
  const [cleared, setCleared] = useState(false);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Privacy Policy — ${SITE_NAME}`,
      url: `${SITE_URL}/privacy`,
      description:
        'Privacy Policy detailing browser-only calculations, localStorage history, cookie consent choices, AdSense placeholders, and affiliate disclosures.',
    }),
    []
  );

  useSeo({
    title: `Privacy Policy — ${SITE_NAME}`,
    description:
      'Learn how Percentage Calculator handles privacy, browser localStorage history, cookies, future AdSense placeholders, and affiliate link disclosures.',
    path: '/privacy',
    ogType: 'website',
    jsonLd,
  });

  const currentConsent = typeof window !== 'undefined' ? getStoredConsent() : null;

  const handleClearAllLocalData = () => {
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
      clearStoredConsent();
    } catch {
      // Ignore storage access errors
    }
    setCleared(true);
    window.setTimeout(() => setCleared(false), 3000);
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B]">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#0F4C81] hover:underline">
            Home
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#334155]">Privacy Policy</span>
        </nav>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#64748B]">Last updated: {LAST_UPDATED}</p>
      </div>

      <div className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-10 text-base leading-[1.75] text-[#334155]">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">1. Browser-Only Calculations</h2>
          <p>
            Percentage Calculator (<span className="font-mono text-sm">{SITE_URL}</span>) runs entirely in your web browser. We do not require accounts, logins, or registration, and we do not transmit the numbers you enter into the calculator to any backend server or database.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">2. Information Stored in localStorage</h2>
          <p>
            To make the calculator convenient across visits, this site stores up to two small keys strictly inside your browser’s <code className="font-mono text-sm">localStorage</code> on your own device:
          </p>
          <ul className="space-y-2 pl-5 list-disc">
            <li>
              <strong>Calculation history:</strong> saved expressions and results that you explicitly choose to keep by clicking &ldquo;Save to history&rdquo; or &ldquo;Copy result.&rdquo;
            </li>
            <li>
              <strong>Cookie consent preference:</strong> remembers whether you clicked &ldquo;Accept&rdquo; or &ldquo;Reject&rdquo; on the cookie consent banner.
            </li>
          </ul>
          <p className="text-sm text-[#475569]">
            Current saved consent status:{' '}
            <strong className="text-[#0F172A]">
              {currentConsent ? currentConsent : 'Not yet selected'}
            </strong>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F4F8] cursor-pointer"
            >
              Update cookie preference
            </button>
            <button
              type="button"
              onClick={handleClearAllLocalData}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FEF2F2] px-4 py-2 text-sm font-medium text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
            >
              {cleared ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Local data cleared
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Clear local history & consent
                </>
              )}
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">3. Cookies & Advertising Placeholders (AdSense)</h2>
          <p>
            This website displays clearly labelled dashed boxes marked &ldquo;Advertisement&rdquo; as layout placeholders for potential future sponsorship or Google AdSense integration. <strong>No live advertising code, tracking pixels, AdSense publisher IDs, or third-party ad cookies are currently active on this site.</strong>
          </p>
          <p>
            If Google AdSense or similar advertising services are enabled in the future, this policy will be updated before activation, and third-party vendors may use cookies (such as Google’s advertising cookies) to serve ads based on prior visits to this or other websites. You would be able to manage or opt out of personalized advertising through your Google Ads Settings or your browser cookie controls, as well as our cookie consent banner.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">4. Affiliate & Recommended Disclosures</h2>
          <p>
            Sections labeled &ldquo;Recommended&rdquo; reserve space for optional curated resource links. Where affiliate links are used in the future, they will carry a clear disclosure (&ldquo;Disclosure: we may earn a commission…&rdquo;) and use <code className="font-mono text-sm">rel=&quot;nofollow sponsored&quot;</code> attributes. Currently, recommended links are non-tracking placeholders.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">5. Hosting & Server Logs</h2>
          <p>
            This site is designed for static hosting on Vercel. As with virtually all web hosts, standard infrastructure logs (such as anonymized IP addresses, browser type, or requested page paths) may be processed temporarily by the hosting provider strictly for reliability, delivery, and abuse prevention.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">6. Contact</h2>
          <p>
            If you have questions about this Privacy Policy, please reach out through our{' '}
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="font-medium text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
            >
              contact page
            </a>{' '}
            or email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#0F4C81] hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
