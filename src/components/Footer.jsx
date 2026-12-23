import ElephantMark from './ElephantMark';
import { isPlainLeftClick } from '../hooks/useRouter';

export default function Footer({ navigate }) {
  const handleNav = (e, to) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a
              href="/"
              className="brand-link"
              onClick={(e) => handleNav(e, '/')}
            >
              <ElephantMark size={38} variant="light" decorative />
              <span className="brand-link__text">
                Tramigo<span className="brand-link__accent">.AI</span>
              </span>
            </a>
            <p className="site-footer__mission">
              Adaptive, research-backed AI workplace support helping individuals with
              intellectual and developmental disabilities build confidence and independence.
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Explore">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__list">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')}>
                  Home
                </a>
              </li>
              <li>
                <a href="/#how-it-works" onClick={(e) => handleNav(e, '/#how-it-works')}>
                  How It Works
                </a>
              </li>
              <li>
                <a href="/research" onClick={(e) => handleNav(e, '/research')}>
                  Research &amp; Citations
                </a>
              </li>
              <li>
                <a href="/early-access" onClick={(e) => handleNav(e, '/early-access')}>
                  Early Access
                </a>
              </li>
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Connect</h2>
            <ul className="site-footer__list">
              <li>
                <a href="mailto:contact@tramigo.ai">contact@tramigo.ai</a>
              </li>
              <li>
                <a
                  href="https://bsky.app/profile/tramigo-ai.bsky.social"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bluesky
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/tramigoai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">© 2026 Tramigo.AI. All rights reserved.</p>
          <p className="site-footer__note">Built for inclusive, community-based employment.</p>
        </div>
      </div>
    </footer>
  );
}
