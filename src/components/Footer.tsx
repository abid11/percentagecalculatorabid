import { CONTACT_EMAIL, SITE_URL } from '../lib/site';

interface FooterProps {
  onNavigate: (to: string, options?: { scrollToId?: string }) => void;
  onOpenCookieSettings: () => void;
  articleLinks: { slug: string; title: string }[];
}

export function Footer({ onNavigate, onOpenCookieSettings, articleLinks }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, scrollToId?: string) => {
    e.preventDefault();
    onNavigate(href, scrollToId ? { scrollToId } : undefined);
  };

  return (
    <footer className="mt-16 border-t border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Site Overview */}
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-base font-bold text-[#0F172A] hover:text-[#0F4C81] transition-colors"
            >
              Percentage Calculator
            </a>
            <p className="text-sm leading-relaxed text-[#475569]">
              Free browser-based calculator for everyday percentages, discounts, markups, growth rates, and step-by-step math explanations.
            </p>
            <p className="text-xs text-[#64748B]">
              Canonical site: <span className="font-mono break-all">{SITE_URL}</span>
            </p>
          </div>

          {/* Site Pages */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#0F172A]">Pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Calculator Home
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  All Guides (10 Articles)
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="text-left text-[#475569] hover:text-[#0F4C81] hover:underline cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>

          {/* Calculator Modes */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#0F172A]">Modes</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/?mode=percent-of#calculator" onClick={(e) => handleNav(e, '/?mode=percent-of', 'calculator')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  What is X% of Y?
                </a>
              </li>
              <li>
                <a href="/?mode=what-percent#calculator" onClick={(e) => handleNav(e, '/?mode=what-percent', 'calculator')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  X is what % of Y?
                </a>
              </li>
              <li>
                <a href="/?mode=percent-change#calculator" onClick={(e) => handleNav(e, '/?mode=percent-change', 'calculator')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Percentage Change
                </a>
              </li>
              <li>
                <a href="/?mode=percent-difference#calculator" onClick={(e) => handleNav(e, '/?mode=percent-difference', 'calculator')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Percentage Difference
                </a>
              </li>
              <li>
                <a href="/?mode=adjust-by-percent#calculator" onClick={(e) => handleNav(e, '/?mode=adjust-by-percent', 'calculator')} className="text-[#475569] hover:text-[#0F4C81] hover:underline">
                  Increase / Decrease Y by X%
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Guides */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#0F172A]">Guides</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {articleLinks.slice(0, 5).map((article) => (
                <li key={article.slug}>
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                    className="text-[#475569] hover:text-[#0F4C81] hover:underline"
                  >
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row: Remaining guides + copyright + static SEO file links */}
        <div className="mt-10 border-t border-[#E2E8F0] pt-6">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#64748B]">
            <span className="font-medium text-[#475569]">More guides:</span>
            {articleLinks.slice(5).map((article) => (
              <a
                key={article.slug}
                href={`/blog/${article.slug}`}
                onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                className="hover:text-[#0F4C81] hover:underline"
              >
                {article.title}
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Percentage Calculator. All calculations run locally in your browser.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/sitemap.xml" className="hover:text-[#0F4C81] hover:underline">
                Sitemap
              </a>
              <a href="/robots.txt" className="hover:text-[#0F4C81] hover:underline">
                robots.txt
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#0F4C81] hover:underline">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
