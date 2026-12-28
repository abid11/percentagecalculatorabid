import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ALL_ARTICLES } from './data/articles';
import { useRouter } from './hooks/useRouter';
import { CALCULATOR_MODES, type CalculatorMode } from './lib/calculator';

function parseModeFromSearch(search: string): CalculatorMode {
  const params = new URLSearchParams(search);
  const candidate = params.get('mode');
  if (candidate && CALCULATOR_MODES.some((m) => m.id === candidate)) {
    return candidate as CalculatorMode;
  }
  return 'percent-of';
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const { path, search, navigate } = useRouter(initialPath);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  const initialMode = useMemo(() => parseModeFromSearch(search), [search]);
  const articleLinks = useMemo(
    () => ALL_ARTICLES.map((article) => ({ slug: article.slug, title: article.title })),
    []
  );

  const handleModeChange = (mode: CalculatorMode) => {
    if (path !== '/') return;
    const nextUrl = mode === 'percent-of' ? '/' : `/?mode=${mode}`;
    window.history.replaceState({}, '', `${nextUrl}${window.location.hash}`);
  };

  let pageContent: React.ReactNode;
  if (path === '/') {
    pageContent = (
      <HomePage initialMode={initialMode} onModeChange={handleModeChange} onNavigate={navigate} />
    );
  } else if (path === '/blog') {
    pageContent = <BlogIndexPage onNavigate={navigate} />;
  } else if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    pageContent = <BlogArticlePage slug={slug} onNavigate={navigate} />;
  } else if (path === '/about') {
    pageContent = <AboutPage onNavigate={navigate} />;
  } else if (path === '/privacy') {
    pageContent = (
      <PrivacyPage
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
      />
    );
  } else if (path === '/contact') {
    pageContent = <ContactPage onNavigate={navigate} />;
  } else {
    pageContent = <NotFoundPage onNavigate={navigate} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F9] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F4C81] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPath={path} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {pageContent}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
        articleLinks={articleLinks}
      />

      <CookieBanner
        forceOpen={cookieSettingsOpen}
        onCloseForceOpen={() => setCookieSettingsOpen(false)}
        onNavigatePrivacy={() => {
          setCookieSettingsOpen(false);
          navigate('/privacy');
        }}
      />
    </div>
  );
}
