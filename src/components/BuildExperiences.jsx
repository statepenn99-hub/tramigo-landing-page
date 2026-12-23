import { useRef, useState } from 'react';

const CAPABILITIES = [
  {
    title: 'Break Down Complex Tasks',
    description:
      'Turn any multi-step workplace routine into calm visual checklists with optional photo cues, timers, and voice read-aloud.',
    tone: 'cobalt',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 6H20M9 12H20M9 18H20M4 6L5 7L7 5M4 12L5 13L7 11M4 18L5 19L7 17"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Create Custom Games',
    description:
      'Convert job routines into quick, confidence-building practice rounds and choice challenges participants actually enjoy.',
    tone: 'warm',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L14.5 8.1L20 8.9L16 12.8L16.9 18.3L12 15.7L7.1 18.3L8 12.8L4 8.9L9.5 8.1L12 3Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Personalize Every Journey',
    description:
      'Adjust prompt density, pacing, and celebration milestones to match each individual’s strengths, goals, and real schedule.',
    tone: 'sage',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7H14M18 7H20M4 17H8M12 17H20M14 7C14 5.34 15.34 4 17 4C18.66 4 20 5.34 20 7C20 8.66 18.66 10 17 10C15.34 10 14 8.66 14 7ZM8 17C8 15.34 9.34 14 11 14C12.66 14 14 15.34 14 17C14 18.66 12.66 20 11 20C9.34 20 8 18.66 8 17Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const TEMPLATES = [
  {
    id: 'cafe',
    label: 'Café Opening',
    role: 'Hospitality & Food Service',
    promptLevel: 'Light Visual Cues',
    steps: [
      { title: 'Sanitize hands & tie apron', cue: '20s warm-water timer' },
      { title: 'Verify filter & brew morning roast', cue: 'Blue indicator check' },
      { title: 'Restock sleeves & flip sign to Open', cue: 'Match S / M / L stacks' },
    ],
    gameMode: 'Order Rush Choice Game',
    gameDesc:
      'Practice greeting guests and choosing the calmest next step when two requests arrive together.',
    milestone: '5-Day Independent Opening Badge',
  },
  {
    id: 'database',
    label: 'Database Entry',
    role: 'Business & Data Operations',
    promptLevel: 'Guided Field Validation',
    steps: [
      { title: 'Open daily client intake queue', cue: 'Filtered to new records' },
      { title: 'Verify required contact & date fields', cue: 'Visual format check' },
      { title: 'Tag completed entries & save summary', cue: 'One-tap completion' },
    ],
    gameMode: 'Field Match Sprint',
    gameDesc:
      'Spot missing or mismatched details across sample records in a calm, visual accuracy round.',
    milestone: 'Zero-Error Data Entry Streak',
  },
  {
    id: 'classroom',
    label: 'Prep Classroom',
    role: 'Education & Learning Support',
    promptLevel: 'Visual Setup Checklist',
    steps: [
      { title: 'Arrange group tables & lesson folders', cue: 'Room layout guide' },
      { title: 'Check tablet charging & display readiness', cue: 'Green power check' },
      { title: 'Post the daily visual schedule on board', cue: 'Confirm order of blocks' },
    ],
    gameMode: 'Classroom Ready Challenge',
    gameDesc:
      'Sequence morning room preparation and smoothly adapt when a teacher updates the day’s activity.',
    milestone: 'Classroom Readiness Partner Badge',
  },
];

export default function BuildExperiences() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const tabRefs = useRef([]);
  const current = TEMPLATES.find((t) => t.id === selectedId) || TEMPLATES[0];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % TEMPLATES.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TEMPLATES.length) % TEMPLATES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TEMPLATES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedId(TEMPLATES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className="band band--tint build-section" aria-labelledby="build-heading">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">Customize in Minutes</span>
          <h2 id="build-heading" className="section-title">
            Build your own experiences.
          </h2>
          <p className="section-intro">
            Every person and every workplace is different. Job coaches, specialists, and families
            can tailor learning tools to real jobs—with just a few clicks.
          </p>
        </div>

        {/* 3 Capability Cards */}
        <div className="capabilities-grid">
          {CAPABILITIES.map((cap) => (
            <article key={cap.title} className="capability-card card-lift" data-reveal>
              <div className={`capability-card__icon capability-card__icon--${cap.tone}`}>
                {cap.icon}
              </div>
              <h3 className="capability-card__title">{cap.title}</h3>
              <p className="capability-card__desc">{cap.description}</p>
            </article>
          ))}
        </div>

        {/* Interactive Quick Experience Builder Preview */}
        <div className="builder-preview" data-reveal>
          <div className="builder-preview__top">
            <div>
              <p className="builder-preview__kicker">Quick Experience Builder Preview</p>
              <h3 className="builder-preview__heading">
                Pick a real workplace template to see Tramigo adapt
              </h3>
            </div>

            <div className="builder-tabs" role="tablist" aria-label="Workplace templates">
              {TEMPLATES.map((tpl, index) => {
                const isSelected = tpl.id === current.id;
                return (
                  <button
                    key={tpl.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${tpl.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tpl.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`builder-tab${isSelected ? ' builder-tab--active' : ''}`}
                    onClick={() => setSelectedId(tpl.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            className="builder-panel builder-preview-animate"
          >
            <div className="builder-panel__col">
              <div className="builder-panel__meta">
                <span className="builder-chip">{current.role}</span>
                <span className="builder-chip builder-chip--soft">{current.promptLevel}</span>
              </div>
              <h4 className="builder-panel__subhead">Generated Visual Step Sequence</h4>
              <ol className="builder-steps">
                {current.steps.map((step, i) => (
                  <li key={step.title} className="builder-step">
                    <span className="builder-step__num tabular-nums">{i + 1}</span>
                    <div>
                      <p className="builder-step__title">{step.title}</p>
                      <p className="builder-step__cue">{step.cue}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="builder-panel__game">
              <span className="builder-panel__game-tag">Matching Practice Mode</span>
              <h4 className="builder-panel__game-title">{current.gameMode}</h4>
              <p className="builder-panel__game-desc">{current.gameDesc}</p>
              <div className="builder-panel__milestone">
                <span className="builder-panel__milestone-dot" aria-hidden="true" />
                <span>Unlocks: {current.milestone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
