import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { SITE_NAME, SITE_URL } from '../lib/site';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

interface BlogArticlePageProps {
  slug: string;
  onNavigate: (to: string, options?: { scrollToId?: string }) => void;
}

export function BlogArticlePage({ slug, onNavigate }: BlogArticlePageProps) {
  const article = getArticleBySlug(slug);
  const related = article ? getRelatedArticles(article) : [];

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/blog/${article.slug}`,
      },
    };
  }, [article]);

  useSeo({
    title: article ? `${article.metaTitle} — ${SITE_NAME}` : `Article Not Found — ${SITE_NAME}`,
    description: article
      ? article.metaDescription
      : 'The requested article could not be found. Browse all percentage guides and use our free online calculator.',
    path: article ? `/blog/${article.slug}` : `/blog/${slug}`,
    ogType: article ? 'article' : 'website',
    jsonLd,
  });

  if (!article) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, scrollToId?: string) => {
    e.preventDefault();
    onNavigate(href, scrollToId ? { scrollToId } : undefined);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
        <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#0F4C81] hover:underline">
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="hover:text-[#0F4C81] hover:underline">
          Blog
        </a>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#334155]">{article.title}</span>
      </nav>

      {/* Main Article */}
      <article className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-10">
        <header className="space-y-4 border-b border-[#E2E8F0] pb-6">
          <p className="text-xs font-medium text-[#64748B]">
            {article.category} · {article.readTimeMinutes} min read · Updated {article.publishedDate}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {article.title}
          </h1>
          <p className="text-base leading-relaxed text-[#475569] sm:text-lg">{article.excerpt}</p>
        </header>

        {/* Intro paragraphs */}
        <div className="space-y-4 text-base leading-[1.75] text-[#334155]">
          {article.intro.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>

        {/* Inline Calculator Callout */}
        <div className="flex flex-col gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold text-[#0F172A]">Try it with your own numbers</p>
              <p className="text-sm text-[#475569]">
                Recommended mode: {article.recommendedModeLabel}
              </p>
            </div>
          </div>
          <a
            href={`/?mode=${article.recommendedMode}#calculator`}
            onClick={(e) => handleNav(e, `/?mode=${article.recommendedMode}`, 'calculator')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B3A63] whitespace-nowrap"
          >
            Open Calculator
          </a>
        </div>

        {/* Article Sections */}
        <div className="space-y-9">
          {article.sections.map((section, idx) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                {section.heading}
              </h2>

              {section.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="text-base leading-[1.75] text-[#334155]">
                  {para}
                </p>
              ))}

              {section.formula && (
                <div className="rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 font-mono text-sm font-medium text-[#0F4C81] break-words">
                  {section.formula}
                </div>
              )}

              {section.bullets && (
                <ul className="space-y-2 pl-5 text-base leading-relaxed text-[#334155] list-disc">
                  {section.bullets.map((item) => (
                    <li key={item.slice(0, 35)}>{item}</li>
                  ))}
                </ul>
              )}

              {section.examples && (
                <div className="space-y-4 pt-1">
                  {section.examples.map((ex) => (
                    <div
                      key={ex.title}
                      className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 space-y-2.5"
                    >
                      <h3 className="font-display text-base font-semibold text-[#0F172A]">
                        {ex.title}
                      </h3>
                      <p className="text-sm font-medium text-[#334155]">{ex.problem}</p>
                      <ol className="space-y-1.5 pl-5 text-sm leading-relaxed text-[#475569] list-decimal">
                        {ex.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                      <p className="pt-1 font-mono text-sm font-semibold text-[#0F4C81]">
                        Answer: {ex.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {section.inlineLink && (
                <p className="pt-1">
                  <a
                    href={section.inlineLink.href}
                    onClick={(e) => {
                      const [pathPart, hashPart] = section.inlineLink!.href.split('#');
                      handleNav(e, pathPart || '/', hashPart);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
                  >
                    {section.inlineLink.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              )}

              {idx === 1 && <AdPlaceholder format="inline" className="my-2" />}
            </section>
          ))}
        </div>

        {/* Conclusion */}
        <section className="space-y-3 border-t border-[#E2E8F0] pt-6">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Key Takeaway</h2>
          {article.conclusion.map((para) => (
            <p key={para.slice(0, 40)} className="text-base leading-[1.75] text-[#334155]">
              {para}
            </p>
          ))}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F4C81]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all guides
          </a>
          <a
            href="/#calculator"
            onClick={(e) => handleNav(e, '/', 'calculator')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white hover:bg-[#0B3A63]"
          >
            Open Percentage Calculator
          </a>
        </div>
      </article>

      {/* Related Guides */}
      {related.length > 0 && (
        <section aria-labelledby="related-articles-heading" className="space-y-4">
          <h2 id="related-articles-heading" className="font-display text-xl font-bold text-[#0F172A]">
            Related Guides
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(e) => handleNav(e, `/blog/${item.slug}`)}
                className="group rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#0F4C81]"
              >
                <p className="text-xs text-[#64748B]">{item.category} · {item.readTimeMinutes} min</p>
                <h3 className="mt-1.5 font-display text-sm font-semibold text-[#0F172A] group-hover:text-[#0F4C81]">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      <AffiliateDisclosure />
    </div>
  );
}
