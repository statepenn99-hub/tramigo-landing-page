import { useEffect } from 'react';

/**
 * Progressive enhancement fallback for scroll-driven entry reveals.
 * Native CSS `@supports ((animation-timeline: view()) and (animation-range: entry))`
 * drives reveals on supporting browsers; this IntersectionObserver runs ONLY
 * on browsers without native support and when reduced motion is not requested.
 */
export function useRevealFallback(routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersNoMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersNoMotion) return undefined;

    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    if (supportsViewTimeline) return undefined;

    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (elements.length === 0) return undefined;

    elements.forEach((el) => {
      el.classList.add('reveal-fallback-pending');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [routeKey]);
}
