import { useMemo } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CalculatorTool } from '../components/CalculatorTool';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { ALL_ARTICLES } from '../data/articles';
import { CALCULATOR_MODES, type CalculatorMode } from '../lib/calculator';
import { COMMON_PERCENTAGE_TABLE, HOME_FAQS, SITE_FULL_TITLE, SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface HomePageProps {
  initialMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
  onNavigate: (to: string, options?: { scrollToId?: string }) => void;
}

const RELATED_TOOLS = [
  {
    title: 'Discount & Sale Price',
    description: 'Subtract a percentage from any sticker price and check your exact savings.',
    href: '/?mode=adjust-by-percent',
    scrollToId: 'calculator',
    guideHref: '/blog/how-to-calculate-discounts-and-sale-prices',
    guideLabel: 'Discount guide',
  },
  {
    title: 'Tip & Sales Tax Calculator',
    description: 'Calculate a percentage amount such as 15% tip or 8.25% sales tax quickly.',
    href: '/?mode=percent-of',
    scrollToId: 'calculator',
    guideHref: '/blog/how-to-calculate-tip-and-tax-percentages',
    guideLabel: 'Tip & tax guide',
  },
  {
    title: 'Fraction to Percentage',
    description: 'Convert numerator over denominator into a clean percentage value.',
    href: '/?mode=what-percent',
    scrollToId: 'calculator',
    guideHref: '/blog/how-to-convert-fractions-to-percentages',
    guideLabel: 'Conversion guide',
  },
  {
    title: 'Growth & Decline Rate',
    description: 'Measure percentage increase or decrease between an old and new figure.',
    href: '/?mode=percent-change',
    scrollToId: 'calculator',
    guideHref: '/blog/percentage-increase-and-decrease-explained',
    guideLabel: '% change guide',
  },
  {
    title: 'Symmetric % Difference',
    description: 'Compare two independent values fairly using their average midpoint.',
    href: '/?mode=percent-difference',
    scrollToId: 'calculator',
    guideHref: '/blog/percentage-difference-vs-percentage-change',
    guideLabel: 'Comparison guide',
  },
];

export function HomePage({ initialMode, onModeChange, onNavigate }: HomePageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: SITE_FULL_TITLE,
          url: `${SITE_URL}/`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          description:
            'Free online percentage calculator with five modes, exact formulas, step-by-step solutions, visual comparison bars, and local history.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    }),
    []
  );

  useSeo({
    title: SITE_FULL_TITLE,
    description:
      'Calculate percentages online free with instant answers, formulas, step-by-step working, and visual bars. Find % of a number, increase, decrease, and difference.',
    path: '/',
    ogType: 'website',
    jsonLd,
  });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, scrollToId?: string) => {
    e.preventDefault();
    onNavigate(href, scrollToId ? { scrollToId } : undefined);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:px-6 sm:py-10">
      {/* Compact Hero + Interactive Tool Above the Fold */}
      <div className="space-y-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Percentage Calculator
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#475569] sm:text-lg">
            Calculate percentages online free with instant answers, exact formulas, step-by-step working, and proportional visual bars. Runs completely in your browser.
          </p>
        </div>

        <CalculatorTool initialMode={initialMode} onModeChange={onModeChange} />
      </div>

      {/* Static Ad Placeholder */}
      <AdPlaceholder format="leaderboard" />

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2 id="how-it-works-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            How It Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Every percentage calculation runs instantly on your device using transparent arithmetic—no sign-up, no server calls, and no hidden rounding.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <span className="font-mono text-xs font-semibold text-[#0F4C81]">01</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">Choose a mode</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Pick from five everyday modes: X% of Y, part-of-whole percentage, % increase/decrease, symmetric % difference, or direct adjustment.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <span className="font-mono text-xs font-semibold text-[#0F4C81]">02</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">Enter values or tap an example</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Type decimals or whole numbers directly, or click any quick preset. Built-in checks catch division by zero and explain what to enter instead.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <span className="font-mono text-xs font-semibold text-[#0F4C81]">03</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">Review steps and save locally</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Read the substituted formula, follow each arithmetic step, inspect the visual bar, copy the formatted summary, or keep it in localStorage history.
            </p>
          </div>
        </div>

        {/* Formula summary strip */}
        <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          <div className="border-b border-[#E2E8F0] px-5 py-3.5">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">Formula Reference for All 5 Modes</h3>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {CALCULATOR_MODES.map((m) => (
              <div
                key={m.id}
                className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <a
                  href={`/?mode=${m.id}#calculator`}
                  onClick={(e) => handleNav(e, `/?mode=${m.id}`, 'calculator')}
                  className="text-sm font-medium text-[#0F172A] hover:text-[#0F4C81] hover:underline"
                >
                  {m.label}
                </a>
                <code className="font-mono text-xs text-[#475569] sm:text-sm">{m.formulaText}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Percentage Table */}
      <section id="common-table" aria-labelledby="common-table-heading" className="scroll-mt-24 space-y-5">
        <div className="max-w-2xl">
          <h2 id="common-table-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            Common Percentage Table
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Quick reference showing everyday percentages alongside their simplified fractions, decimal equivalents, sample values out of 200, and mental math shortcuts.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th scope="col" className="px-4 py-3 font-display text-xs font-semibold text-[#334155]">
                  Percentage
                </th>
                <th scope="col" className="px-4 py-3 font-display text-xs font-semibold text-[#334155]">
                  Fraction
                </th>
                <th scope="col" className="px-4 py-3 font-display text-xs font-semibold text-[#334155]">
                  Decimal
                </th>
                <th scope="col" className="px-4 py-3 font-display text-xs font-semibold text-[#334155]">
                  Value of 200
                </th>
                <th scope="col" className="px-4 py-3 font-display text-xs font-semibold text-[#334155]">
                  Mental Shortcut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {COMMON_PERCENTAGE_TABLE.map((row) => (
                <tr key={row.percent} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-2.5 font-mono font-semibold tabular-nums text-[#0F4C81]">
                    {row.percent}
                  </td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-[#0F172A]">{row.fraction}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-[#475569]">{row.decimal}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-[#0F172A]">{row.example200}</td>
                  <td className="px-4 py-2.5 text-[#475569]">{row.mentalTrick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Tools */}
      <section aria-labelledby="related-tools-heading" className="space-y-5">
        <div className="max-w-2xl">
          <h2 id="related-tools-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            Related Percentage Tools
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Jump straight into a dedicated calculator mode or read the matching step-by-step guide.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED_TOOLS.map((tool) => (
            <div
              key={tool.title}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#0F172A]">{tool.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{tool.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-3 text-sm">
                <a
                  href={`${tool.href}#${tool.scrollToId}`}
                  onClick={(e) => handleNav(e, tool.href, tool.scrollToId)}
                  className="inline-flex items-center gap-1 font-medium text-[#0F4C81] hover:underline"
                >
                  Open mode
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={tool.guideHref}
                  onClick={(e) => handleNav(e, tool.guideHref)}
                  className="text-[#475569] hover:text-[#0F172A] hover:underline"
                >
                  {tool.guideLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Guides from Blog */}
      <section aria-labelledby="guides-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id="guides-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
              Percentage Guides & Tutorials
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
              Ten clear, example-driven guides covering formulas, discounts, tips, fractions, and common statistical traps.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C81] hover:underline shrink-0"
          >
            View all 10 guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ALL_ARTICLES.slice(0, 6).map((article) => (
            <a
              key={article.slug}
              href={`/blog/${article.slug}`}
              onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
              className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#0F4C81]"
            >
              <div>
                <p className="text-xs text-[#64748B]">
                  {article.category} · {article.readTimeMinutes} min read
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0F4C81]">
                  {article.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81]">
                Read guide
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Recommended Disclosure Placeholder */}
      <AffiliateDisclosure />

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 space-y-5">
        <div className="max-w-2xl">
          <h2 id="faq-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Straightforward answers to common percentage questions and calculator details.
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-base font-semibold text-[#0F172A] hover:bg-[#FAFBFD] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F4C81]">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#475569]">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
