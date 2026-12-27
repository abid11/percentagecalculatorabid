import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface BlogIndexPageProps {
  onNavigate: (to: string, options?: { scrollToId?: string }) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Percentage Guides & Blog — Percentage Calculator',
      url: `${SITE_URL}/blog`,
      description:
        'Ten complete guides covering percentage formulas, increase and decrease, discounts, tips, taxes, fractions, and common statistical mistakes.',
      hasPart: ALL_ARTICLES.map((article) => ({
        '@type': 'Article',
        headline: article.title,
        url: `${SITE_URL}/blog/${article.slug}`,
      })),
    }),
    []
  );

  useSeo({
    title: 'Percentage Guides & Articles — Percentage Calculator',
    description:
      'Read 10 practical, step-by-step guides on calculating percentages, discounts, tax, tips, percentage change vs. difference, and fraction conversions.',
    path: '/blog',
    ogType: 'website',
    jsonLd,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, scrollToId?: string) => {
    e.preventDefault();
    onNavigate(href, scrollToId ? { scrollToId } : undefined);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="max-w-3xl space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B]">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#0F4C81] hover:underline">
            Home
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#334155]">Blog</span>
        </nav>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Percentage Guides & Tutorials
        </h1>
        <p className="text-base leading-relaxed text-[#475569]">
          Practical, plain-English guides with verified formulas, worked examples, and everyday mental math tips. Every guide pairs directly with our free browser calculator.
        </p>
      </div>

      {/* Interactive Filter & Search Controls */}
      <div className="flex flex-col gap-4 border-y border-[#E2E8F0] py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
          {['All', ...ARTICLE_CATEGORIES].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0F4C81] text-white'
                    : 'bg-[#FFFFFF] border border-[#E2E8F0] text-[#334155] hover:bg-[#F1F4F8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides…"
            aria-label="Search blog guides"
            className="block min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C81] focus:outline-2 focus:outline-[#0F4C81]/20"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
          <p className="text-sm text-[#475569]">No guides matched your search. Try clearing the filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-3 min-h-[40px] rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white hover:bg-[#0B3A63] cursor-pointer"
          >
            Show all 10 guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#0F4C81]"
            >
              <div>
                <p className="text-xs text-[#64748B]">
                  {article.category} · {article.readTimeMinutes} min read · Updated {article.publishedDate}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#0F172A]">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                    className="group-hover:text-[#0F4C81] focus-visible:outline-2 focus-visible:outline-[#0F4C81]"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-sm">
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0F4C81] hover:underline"
                >
                  Read full guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`/?mode=${article.recommendedMode}#calculator`}
                  onClick={(e) => handleNav(e, `/?mode=${article.recommendedMode}`, 'calculator')}
                  className="text-xs text-[#64748B] hover:text-[#0F4C81] hover:underline"
                >
                  Open {article.recommendedModeLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdPlaceholder format="leaderboard" />
    </div>
  );
}
