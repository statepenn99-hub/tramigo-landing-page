import { isPlainLeftClick } from '../hooks/useRouter';

const PATHWAYS = [
  {
    id: 'participants',
    title: 'Participants & Families',
    description:
      'Interested in trying Tramigo.AI for upcoming job prep, daily workplace routines, or independent living milestones? Join our early pilot list.',
    ctaLabel: 'Request Participant Access',
    tone: 'cobalt',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M16 19V17.5C16 15.57 14.43 14 12.5 14H7.5C5.57 14 4 15.57 4 17.5V19M13.5 7.5C13.5 9.43 11.93 11 10 11C8.07 11 6.5 9.43 6.5 7.5C6.5 5.57 8.07 4 10 4C11.93 4 13.5 5.57 13.5 7.5ZM20 19V17.5C20 16.02 19.07 14.76 17.76 14.25M16.5 4.25C17.8 4.76 18.72 6.02 18.72 7.5C18.72 8.98 17.8 10.24 16.5 10.75"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'specialists',
    title: 'Job Coaches & Specialists',
    description:
      'Support multiple participants with custom visual workflows, fading prompts, and progress milestones tailored to real community employers.',
    ctaLabel: 'Connect as a Specialist',
    tone: 'warm',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7M4 9C4 7.9 4.9 7 6 7H18C19.1 7 20 7.9 20 9V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V9ZM9 13H15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'researchers',
    title: 'Research Collaborators',
    description:
      'Studying inclusive employment outcomes, self-determination, or assistive AI? Let’s talk about pilot evaluation and evidence-based co-design.',
    ctaLabel: 'Discuss Research',
    tone: 'sage',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 4H14L19 9V19C19 19.55 18.55 20 18 20H6C5.45 20 5 19.55 5 19V4ZM14 4V9H19M9 13H15M9 16.5H13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function EarlyAccessPage({ navigate }) {
  const handleNav = (e, to) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="subpage">
      <section className="subpage-hero" aria-labelledby="early-access-heading">
        <div className="container">
          <span className="eyebrow">Private Pilot • Early Access</span>
          <h1 id="early-access-heading" className="subpage-title">
            Early access is coming soon.
          </h1>
          <p className="subpage-lead">
            Tramigo.AI participant and specialist accounts are currently in private pilot
            development. Reach out directly below if you would like to connect with our team.
          </p>
        </div>
      </section>

      <section className="band band--tint early-access-section" aria-label="Early access pathways">
        <div className="container">
          <div className="pathways-grid">
            {PATHWAYS.map((pathway) => (
              <article key={pathway.id} className="pathway-card">
                <div className={`capability-card__icon capability-card__icon--${pathway.tone}`}>
                  {pathway.icon}
                </div>
                <h2 className="pathway-card__title">{pathway.title}</h2>
                <p className="pathway-card__desc">{pathway.description}</p>
                <div className="pathway-card__footer">
                  <button
                    type="button"
                    className="btn pathway-card__cta pathway-card__cta--disabled"
                    disabled
                  >
                    {pathway.ctaLabel}
                  </button>
                  <p className="pathway-card__status">Coming soon</p>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Contact & Social Strip */}
          <div className="contact-strip">
            <div className="contact-strip__info">
              <h2 className="contact-strip__title">Prefer to reach out directly?</h2>
              <p className="contact-strip__text">
                Email us anytime at{' '}
                <a href="mailto:contact@tramigo.ai" className="contact-strip__email">
                  contact@tramigo.ai
                </a>{' '}
                or follow our updates on social.
              </p>
            </div>

            <div className="contact-strip__links">
              <a
                href="https://bsky.app/profile/tramigo-ai.bsky.social"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Bluesky <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href="https://instagram.com/tramigoai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Instagram <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>

          <div className="subpage-nav-links">
            <a href="/" className="text-link" onClick={(e) => handleNav(e, '/')}>
              <span aria-hidden="true">←</span> Back to Home
            </a>
            <a href="/research" className="text-link" onClick={(e) => handleNav(e, '/research')}>
              Explore Our Research <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
