import { SITE_NAME } from '../lib/site';
import { useSeo } from '../hooks/useSeo';

interface NotFoundPageProps {
  onNavigate: (to: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  useSeo({
    title: `Page Not Found — ${SITE_NAME}`,
    description: 'The requested page could not be found. Return to the Percentage Calculator or browse our guides.',
    path: '/',
    ogType: 'website',
  });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[#0F4C81]">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">Page not found</h1>
      <p className="mt-3 text-base text-[#475569]">
        That address does not match any page on Percentage Calculator. Try heading back to the calculator or exploring our guides.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F4C81] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3A63]"
        >
          Go to Calculator
        </a>
        <a
          href="/blog"
          onClick={(e) => handleNav(e, '/blog')}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F1F4F8]"
        >
          Browse Blog
        </a>
      </div>
    </div>
  );
}
