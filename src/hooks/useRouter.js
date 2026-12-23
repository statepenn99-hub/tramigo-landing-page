import { useCallback, useEffect, useState } from 'react';

const ROUTE_META = {
  '/': {
    title: 'Tramigo.AI — Inclusive Employment Powered by Adaptive AI',
    description:
      'Tramigo.AI facilitates inclusive, community-based employment for individuals with intellectual and developmental disabilities through adaptive, research-backed AI support.',
  },
  '/research': {
    title: 'Research & Citations | Tramigo.AI',
    description:
      'Peer-reviewed studies on inclusive employment outcomes, choice-making, self-determination, and practitioner frameworks informing Tramigo.AI.',
  },
  '/early-access': {
    title: 'Early Access & Contact | Tramigo.AI',
    description:
      'Request early access to Tramigo.AI for participants, families, job coaches, specialists, and research collaborators.',
  },
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/login') return '/early-access';
  if (cleaned === '/research' || cleaned === '/early-access') return cleaned;
  return '/';
}

export function isPlainLeftClick(event) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function useRouter() {
  const [route, setRoute] = useState(() => {
    if (typeof window === 'undefined') return '/';
    const raw = window.location.pathname;
    const normalized = normalizePath(raw);
    if (raw === '/login' || (raw !== '/' && raw !== normalized)) {
      window.history.replaceState({}, '', normalized + window.location.hash);
    }
    return normalized;
  });

  // Sync document.title and meta description on route change
  useEffect(() => {
    const meta = ROUTE_META[route] || ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  // Listen for browser Back/Forward
  useEffect(() => {
    const handlePopState = () => {
      const normalized = normalizePath(window.location.pathname);
      if (window.location.pathname === '/login') {
        window.history.replaceState({}, '', '/early-access');
      }
      setRoute(normalized);
      if (window.location.hash) {
        const targetId = window.location.hash.slice(1);
        requestAnimationFrame(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'auto' });
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const [rawPath, hashPart] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const hash = hashPart ? `#${hashPart}` : '';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = reducedMotion ? 'auto' : 'smooth';

    const currentNormalized = normalizePath(window.location.pathname);
    const fullUrl = `${targetPath}${hash}`;

    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }

    if (currentNormalized !== targetPath) {
      setRoute(targetPath);
    }

    if (hashPart) {
      // Wait for React render if switching routes before scrolling to anchor
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: scrollBehavior });
          }
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    }
  }, []);

  return { route, navigate };
}
