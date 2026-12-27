import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { CALCULATOR_MODES } from '../lib/calculator';
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface AboutPageProps {
  onNavigate: (to: string, options?: { scrollToId?: string }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About — ${SITE_NAME}`,
      url: `${SITE_URL}/about`,
      description:
        'Learn how Percentage Calculator works, the exact mathematical formulas it uses, and our commitment to accuracy, accessibility, and browser-only privacy.',
    }),
    []
  );

  useSeo({
    title: `About — ${SITE_NAME}`,
    description:
      'Learn about Percentage Calculator: a fast, free, client-side percentage tool built for clarity, accuracy, step-by-step math explanations, and privacy.',
    path: '/about',
    ogType: 'website',
    jsonLd,
  });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, scrollToId?: string) => {
    e.preventDefault();
    onNavigate(href, scrollToId ? { scrollToId } : undefined);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B]">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#0F4C81] hover:underline">
            Home
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#334155]">About</span>
        </nav>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          About Percentage Calculator
        </h1>
        <p className="text-base leading-relaxed text-[#475569]">
          A straightforward, free math utility designed to give you accurate percentage answers alongside the exact formula and working behind every result.
        </p>
      </div>

      <div className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-10">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Why We Built This Tool</h2>
          <p className="text-base leading-[1.75] text-[#334155]">
            Most online percentage calculators spit out a single bare number without showing how it was reached. When checking an invoice, double-checking a discount, comparing year-over-year growth, or helping a student review homework, seeing the substituted formula and intermediate steps matters just as much as the final figure.
          </p>
          <p className="text-base leading-[1.75] text-[#334155]">
            Percentage Calculator at <span className="font-mono text-sm text-[#0F172A]">{SITE_URL}</span> keeps the interface clean, fast, and accessible on both desktop and mobile devices—with no accounts, no sign-up walls, and no server-side tracking of your numbers.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Formulas & Accuracy Standards</h2>
          <p className="text-base leading-[1.75] text-[#334155]">
            Every calculation runs strictly inside your browser using standard IEEE-754 floating-point math paired with decimal rounding cleanup so values like <span className="font-mono text-sm">15% of 200</span> always display cleanly as <span className="font-mono text-sm">30</span> rather than noisy trailing decimals.
          </p>
          <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0]">
            {CALCULATOR_MODES.map((m) => (
              <div key={m.id} className="p-4">
                <p className="font-display text-sm font-semibold text-[#0F172A]">{m.label}</p>
                <p className="mt-1 font-mono text-xs sm:text-sm text-[#0F4C81]">{m.formulaText}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#475569]">
            Where division by zero would occur (such as finding a percentage of 0 or percentage change starting from 0), the tool displays a clear explanation rather than showing <span className="font-mono">NaN</span> or <span className="font-mono">Infinity</span>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Privacy & Accessibility Principles</h2>
          <ul className="space-y-2 pl-5 text-base leading-relaxed text-[#334155] list-disc">
            <li>Client-side execution: your entered values never leave your device.</li>
            <li>Optional local history: saved calculations stay inside browser localStorage and can be cleared anytime.</li>
            <li>Readable typography, high color contrast, large touch targets, and keyboard-friendly controls.</li>
            <li>No fabricated testimonials, fake ratings, or invented usage statistics.</li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-[#E2E8F0] pt-6">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Get in Touch</h2>
          <p className="text-base leading-[1.75] text-[#334155]">
            Spotted a typo in one of our guides or have a suggestion for an additional example? Send a note via our{' '}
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
          <div className="pt-2">
            <a
              href="/#calculator"
              onClick={(e) => handleNav(e, '/', 'calculator')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white hover:bg-[#0B3A63]"
            >
              Start calculating
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
