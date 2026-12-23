import { isPlainLeftClick } from '../hooks/useRouter';

export default function PreFooterCta({ navigate }) {
  return (
    <section className="band band--canvas cta-band" aria-labelledby="pilot-cta-heading">
      <div className="container">
        <div className="cta-banner on-dark" data-reveal>
          <div className="cta-banner__content">
            <span className="eyebrow eyebrow--on-dark">Private Pilot</span>
            <h2 id="pilot-cta-heading" className="cta-banner__title">
              Help shape the future of inclusive work.
            </h2>
            <p className="cta-banner__body">
              Tramigo.AI is partnering with participants, families, job coaches, and researchers as
              we prepare our private pilot. Join the early access list or reach out directly.
            </p>

            <div className="cta-banner__actions">
              <a
                href="/early-access"
                className="btn btn--white"
                onClick={(e) => {
                  if (!isPlainLeftClick(e)) return;
                  e.preventDefault();
                  navigate('/early-access');
                }}
              >
                Request Early Access <span aria-hidden="true">→</span>
              </a>
              <a href="mailto:contact@tramigo.ai" className="btn btn--outline-dark">
                Email contact@tramigo.ai
              </a>
            </div>
          </div>

          <div className="cta-banner__social">
            <p className="cta-banner__social-label">Follow our progress</p>
            <div className="cta-banner__social-links">
              <a
                href="https://bsky.app/profile/tramigo-ai.bsky.social"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Bluesky <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href="https://instagram.com/tramigoai"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Instagram <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
