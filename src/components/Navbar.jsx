import { useEffect, useRef, useState } from 'react';
import ElephantMark from './ElephantMark';
import { isPlainLeftClick } from '../hooks/useRouter';

export default function Navbar({ route, navigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync React state with native modal <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  }, [drawerOpen]);

  // Close drawer if viewport widens past mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => {
      if (e.matches) setDrawerOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleLinkClick = (e, to) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    setDrawerOpen(false);
    navigate(to);
  };

  const handleDialogClick = (e) => {
    // Light-dismiss when clicking the backdrop outside the sheet
    if (e.target === dialogRef.current) {
      setDrawerOpen(false);
    }
  };

  const handleDialogCancel = (e) => {
    // Native Escape key closes dialog and keeps React state in sync
    e.preventDefault();
    setDrawerOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href="/"
          className="brand-link"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-current={route === '/' ? 'page' : undefined}
        >
          <ElephantMark size={38} variant="light" decorative />
          <span className="brand-link__text">
            Tramigo<span className="brand-link__accent">.AI</span>
          </span>
        </a>

        {/* Desktop Navigation (>= 768px) */}
        <nav className="desktop-nav" aria-label="Primary">
          <ul className="desktop-nav__list">
            <li>
              <a
                href="/#how-it-works"
                className="nav-item"
                onClick={(e) => handleLinkClick(e, '/#how-it-works')}
              >
                How It Works
              </a>
            </li>
            <li>
              <a
                href="/research"
                className="nav-item"
                aria-current={route === '/research' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, '/research')}
              >
                Research
              </a>
            </li>
            <li>
              <a
                href="/early-access"
                className="btn btn--primary btn--compact"
                aria-current={route === '/early-access' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, '/early-access')}
              >
                Early Access
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Actions (< 768px) */}
        <div className="mobile-actions">
          <a
            href="/early-access"
            className="btn btn--primary btn--compact"
            aria-current={route === '/early-access' ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, '/early-access')}
          >
            Early Access
          </a>
          <button
            ref={triggerRef}
            type="button"
            className="menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Native Modal Dialog Slide-Over Drawer for Mobile */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Site navigation"
        onClick={handleDialogClick}
        onCancel={handleDialogCancel}
      >
        <div className="mobile-drawer__sheet">
          <div className="mobile-drawer__header">
            <a
              href="/"
              className="brand-link"
              onClick={(e) => handleLinkClick(e, '/')}
            >
              <ElephantMark size={34} variant="light" decorative />
              <span className="brand-link__text">
                Tramigo<span className="brand-link__accent">.AI</span>
              </span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
            <ul className="mobile-drawer__list">
              <li>
                <a
                  href="/"
                  className="mobile-drawer__link"
                  aria-current={route === '/' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  className="mobile-drawer__link"
                  onClick={(e) => handleLinkClick(e, '/#how-it-works')}
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="/research"
                  className="mobile-drawer__link"
                  aria-current={route === '/research' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/research')}
                >
                  Research &amp; Citations
                </a>
              </li>
              <li>
                <a
                  href="/early-access"
                  className="mobile-drawer__link"
                  aria-current={route === '/early-access' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/early-access')}
                >
                  Early Access
                </a>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href="/early-access"
              className="btn btn--primary mobile-drawer__cta"
              onClick={(e) => handleLinkClick(e, '/early-access')}
            >
              Request Early Access <span aria-hidden="true">→</span>
            </a>
            <a href="mailto:contact@tramigo.ai" className="mobile-drawer__email">
              contact@tramigo.ai
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
