import { useCallback, useEffect, useState } from 'react';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function useRouter(initialPath?: string) {
  const [path, setPath] = useState<string>(() =>
    initialPath !== undefined
      ? normalizePath(initialPath)
      : typeof window !== 'undefined'
        ? normalizePath(window.location.pathname)
        : '/'
  );
  const [search, setSearch] = useState<string>(() =>
    initialPath !== undefined ? '' : typeof window !== 'undefined' ? window.location.search : ''
  );

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      setSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean; scrollToId?: string }) => {
    if (typeof window === 'undefined') return;

    const url = new URL(to, window.location.origin);
    const targetPath = normalizePath(url.pathname);
    const targetSearch = url.search;
    const fullTarget = `${targetPath}${targetSearch}${url.hash}`;

    const isSameRoute =
      targetPath === normalizePath(window.location.pathname) &&
      targetSearch === window.location.search;

    if (!isSameRoute || options?.replace) {
      if (options?.replace) {
        window.history.replaceState({}, '', fullTarget);
      } else {
        window.history.pushState({}, '', fullTarget);
      }
      setPath(targetPath);
      setSearch(targetSearch);
    }

    const scrollTarget = options?.scrollToId || (url.hash ? url.hash.slice(1) : '');
    if (scrollTarget) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else if (!isSameRoute) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { path, search, navigate };
}
