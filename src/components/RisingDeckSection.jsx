import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const DECK_STEPS = [
  {
    num: '01',
    title: 'Clear, Step-by-Step Guidance',
    summary:
      'Complex workplace routines are broken into calm, visual steps with plain language, timers, and zero cognitive clutter.',
    theme: 'light',
    visual: 'breakdown',
  },
  {
    num: '02',
    title: 'Adaptive AI Support',
    summary:
      'As confidence grows, Tramigo gently fades prompts—from full visual coaching on day one to light check-ins and independence.',
    theme: 'light',
    visual: 'fadeout',
  },
  {
    num: '03',
    title: 'Research-Backed Play',
    summary:
      'Practice real job scenarios through short, dignity-first choice challenges rooted in self-determination science.',
    theme: 'light',
    visual: 'choices',
  },
  {
    num: '04',
    title: 'Meaningful Milestones',
    summary:
      'Track streaks, celebrate mastered roles, and share real progress across participants, families, and job coaches.',
    theme: 'dark',
    visual: 'milestone',
  },
];

function StepVisual({ type }) {
  if (type === 'breakdown') {
    return (
      <div className="deck-diagram deck-diagram--breakdown" aria-hidden="true">
        <div className="mini-step mini-step--done">
          <span className="mini-step__num tabular-nums">1</span>
          <div className="mini-step__copy">
            <strong>Sanitize &amp; prep station</strong>
            <span>Check cloth · Wipe counter</span>
          </div>
          <span className="mini-step__pill">Ready</span>
        </div>
        <div className="mini-step mini-step--active">
          <span className="mini-step__num tabular-nums">2</span>
          <div className="mini-step__copy">
            <strong>Verify client intake fields</strong>
            <span>Match required name &amp; date cues</span>
          </div>
          <span className="mini-step__pill mini-step__pill--blue">Active</span>
        </div>
        <div className="mini-step">
          <span className="mini-step__num tabular-nums">3</span>
          <div className="mini-step__copy">
            <strong>Confirm shift checklist</strong>
            <span>Tap done to notify coach</span>
          </div>
          <span className="mini-step__pill">Next</span>
        </div>
      </div>
    );
  }

  if (type === 'fadeout') {
    return (
      <div className="deck-diagram deck-diagram--fadeout" aria-hidden="true">
        <div className="fade-row">
          <div className="fade-row__head">
            <span>Week 1 · Full prompts</span>
            <span className="tabular-nums">100% support</span>
          </div>
          <div className="fade-row__track">
            <div className="fade-row__fill fade-row__fill--full" />
          </div>
        </div>
        <div className="fade-row">
          <div className="fade-row__head">
            <span>Week 3 · Light cues</span>
            <span className="tabular-nums">45% support</span>
          </div>
          <div className="fade-row__track">
            <div className="fade-row__fill fade-row__fill--mid" />
          </div>
        </div>
        <div className="fade-row">
          <div className="fade-row__head">
            <span>Week 6 · Independent</span>
            <span className="tabular-nums">Self-led</span>
          </div>
          <div className="fade-row__track">
            <div className="fade-row__fill fade-row__fill--ind" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'choices') {
    return (
      <div className="deck-diagram deck-diagram--choices" aria-hidden="true">
        <p className="choice-prompt">
          <strong>Choice Challenge:</strong> A customer asks for a napkin while you are stocking cups.
          What feels best first?
        </p>
        <div className="choice-grid">
          <div className="choice-tile choice-tile--selected">
            <span className="choice-tile__badge">A</span>
            <span>Hand a napkin with a smile, then finish stacking</span>
          </div>
          <div className="choice-tile">
            <span className="choice-tile__badge">B</span>
            <span>Point to the napkin bar &amp; ask if they need more</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="deck-diagram deck-diagram--milestone" aria-hidden="true">
      <div className="milestone-badge">
        <div className="milestone-badge__icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3L14.7 8.4L20.6 9.3L16.3 13.5L17.3 19.4L12 16.6L6.7 19.4L7.7 13.5L3.4 9.3L9.3 8.4L12 3Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <span className="milestone-badge__kicker">Milestone Unlocked</span>
          <strong className="milestone-badge__title">5-Day Opening Streak</strong>
        </div>
      </div>
      <div className="streak-dots">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
          <div key={day} className="streak-dot">
            <span className="streak-dot__circle">✓</span>
            <span className="streak-dot__day">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RisingDeckSection() {
  const prefersReduced = usePrefersReducedMotion();
  const runwayRef = useRef(null);
  // Continuous scroll progress 0..3 (representing cards 0, 1, 2, 3)
  const [deckProgress, setDeckProgress] = useState(0);

  // Rising Deck always functions across desktop, reduced laptop, tablet, and mobile;
  // only falls back to a static list when the user prefers reduced motion.
  const interactiveMode = !prefersReduced;

  useEffect(() => {
    if (!interactiveMode) return undefined;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setDeckProgress(0);
        return;
      }
      const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      setDeckProgress(raw * (DECK_STEPS.length - 1));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [interactiveMode]);

  const activeStepIdx = Math.min(
    DECK_STEPS.length - 1,
    Math.max(0, Math.round(deckProgress))
  );

  const jumpToStep = (index) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = runwayTop + (index / (DECK_STEPS.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  // Mobile (< 1024px) or prefers-reduced-motion: clean vertical stack of all 4 cards
  if (!interactiveMode) {
    return (
      <section
        id="how-it-works"
        className="band band--canvas rising-deck rising-deck--stacked"
        aria-labelledby="how-it-works-heading"
      >
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">How Tramigo Works</span>
            <h2 id="how-it-works-heading" className="section-title">
              Evidence-based and fun.
            </h2>
            <p className="section-intro">
              Master the skills for jobs and independent living through an AI-powered platform
              that turns daily tasks into research-backed games and meaningful milestones.
            </p>
          </div>

          <div className="deck-stack-list">
            {DECK_STEPS.map((step) => (
              <article
                key={step.num}
                className={`deck-card${step.theme === 'dark' ? ' deck-card--dark on-dark' : ''}`}
                data-reveal
              >
                <div className="deck-card__head">
                  <span className="deck-card__step-tag tabular-nums">Step {step.num}</span>
                  <h3 className="deck-card__title">{step.title}</h3>
                  <p className="deck-card__summary">{step.summary}</p>
                </div>
                <StepVisual type={step.visual} />
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Laptop (>= 1024px) & no-reduced-motion: 1-by-1 rising card deck choreography
  return (
    <section
      id="how-it-works"
      ref={runwayRef}
      className="band band--canvas rising-deck rising-deck--sticky-runway"
      aria-labelledby="how-it-works-heading"
    >
      <div className="rising-deck__sticky">
        <div className="container rising-deck__grid">
          {/* Left Narrative Column (5 cols) */}
          <div className="rising-deck__narrative">
            <span className="eyebrow">How Tramigo Works</span>
            <h2 id="how-it-works-heading" className="section-title">
              Evidence-based and fun.
            </h2>
            <p className="section-intro">
              Master the skills for jobs and independent living through an AI-powered platform
              that turns daily tasks into research-backed games and meaningful milestones.
            </p>

            <div className="rising-deck__status">
              <span className="rising-deck__step-label tabular-nums">
                Step 0{activeStepIdx + 1} of 0{DECK_STEPS.length}
              </span>
              <span className="rising-deck__step-name">
                {DECK_STEPS[activeStepIdx].title}
              </span>
            </div>

            <div className="step-pills" role="group" aria-label="Jump to workflow step">
              {DECK_STEPS.map((step, index) => {
                const isCurrent = index === activeStepIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    className={`step-pill tabular-nums${isCurrent ? ' step-pill--active' : ''}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => jumpToStep(index)}
                  >
                    {step.num}
                    <span className="sr-only"> — {step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Clipped Rising Deck Stage (7 cols) */}
          <div className="rising-deck__stage">
            {DECK_STEPS.map((step, index) => {
              // Step 0 starts fully landed (enterT = 1).
              // Steps 1..3 glide smoothly up from below as deckProgress crosses (index - 1) -> index.
              const enterT =
                index === 0 ? 1 : Math.min(1, Math.max(0, deckProgress - (index - 1)));
              // How many newer cards have risen above this card (0..3)
              const coveredBy = Math.max(0, deckProgress - index);

              const translateYPercent = index === 0 ? 0 : (1 - enterT) * 116;
              const tuckY = -Math.min(coveredBy, 2.2) * 14;
              const scale = 1 - Math.min(coveredBy, 2.5) * 0.038;
              const opacity =
                index === 0
                  ? Math.max(0.32, 1 - coveredBy * 0.24)
                  : enterT <= 0.01
                    ? 0
                    : Math.max(0.35, 1 - coveredBy * 0.24);

              return (
                <article
                  key={step.num}
                  className={`deck-card deck-card--layered${
                    step.theme === 'dark' ? ' deck-card--dark on-dark' : ''
                  }`}
                  style={{
                    zIndex: index + 1,
                    opacity,
                    transform: `translate3d(0, calc(${translateYPercent}% + ${tuckY}px), 0) scale(${scale})`,
                    pointerEvents: index === activeStepIdx ? 'auto' : 'none',
                  }}
                >
                  <div className="deck-card__head">
                    <span className="deck-card__step-tag tabular-nums">Step {step.num}</span>
                    <h3 className="deck-card__title">{step.title}</h3>
                    <p className="deck-card__summary">{step.summary}</p>
                  </div>
                  <StepVisual type={step.visual} />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
