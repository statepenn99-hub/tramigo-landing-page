import { useEffect, useState } from 'react';
import ElephantMark from './ElephantMark';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const DEMO_STEPS = [
  {
    id: 0,
    title: 'Wash hands & put on apron',
    hint: '20-second warm water reminder',
    coach: 'Great start! Tie your apron comfortably and tap when you are ready for step 2.',
  },
  {
    id: 1,
    title: 'Check water filter & brew batch',
    hint: 'Visual brew timer · Tap when ready',
    coach: 'Light visual cue active: confirm the blue filter mark is aligned, then start the brew.',
  },
  {
    id: 2,
    title: 'Label roast time & stock cups',
    hint: 'Match cup sleeves to medium & large stacks',
    coach: 'Nice pace! You completed this independently yesterday—just a quick label check today.',
  },
  {
    id: 3,
    title: 'Wipe counter & switch sign to Open',
    hint: 'Final readiness check',
    coach: 'Almost done! Flip the door sign to Open and celebrate finishing your opening routine.',
  },
];

export default function GuidedShiftDemo() {
  const prefersReduced = usePrefersReducedMotion();
  // completedCount: 0..4 (when 4, all steps done -> milestone state)
  const [completedCount, setCompletedCount] = useState(() => (prefersReduced ? 2 : 1));
  const [manualInteraction, setManualInteraction] = useState(false);

  const isAutoPlaying = !prefersReduced;

  useEffect(() => {
    if (!isAutoPlaying) return undefined;

    const delay = completedCount === DEMO_STEPS.length ? 3600 : 2600;
    const timer = window.setTimeout(() => {
      setManualInteraction(false);
      setCompletedCount((prev) => (prev >= DEMO_STEPS.length ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, completedCount]);

  const progressPercent = Math.round((completedCount / DEMO_STEPS.length) * 100);
  const isComplete = completedCount === DEMO_STEPS.length;
  const activeStepIndex = isComplete ? -1 : completedCount;

  const coachMessage = isComplete
    ? 'Shift Opening Complete! 4 of 4 steps mastered — 5-day streak unlocked.'
    : DEMO_STEPS[activeStepIndex].coach;

  const handleStepClick = (index) => {
    setManualInteraction(true);
    if (index === completedCount) {
      setCompletedCount(index + 1);
    } else if (index < completedCount) {
      setCompletedCount(index);
    } else {
      setCompletedCount(index + 1);
    }
  };

  return (
    <section className="shift-demo" aria-labelledby="guided-shift-demo-title">
      <div className="shift-demo__header">
        <div className="shift-demo__title-group">
          <ElephantMark size={36} variant="light" decorative />
          <div>
            <p className="shift-demo__kicker">Tramigo Companion</p>
            <h2 id="guided-shift-demo-title" className="shift-demo__title">
              Guided Shift · Café Opening
            </h2>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="shift-demo__progress-row">
        <span className="shift-demo__progress-label tabular-nums">
          {completedCount} of {DEMO_STEPS.length} steps complete
        </span>
        <span className="shift-demo__progress-pct tabular-nums">{progressPercent}%</span>
      </div>
      <div
        className="shift-demo__progress-track"
        role="progressbar"
        aria-label="Opening shift progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
      >
        <div
          className="shift-demo__progress-fill"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Interactive Steps List */}
      <ol className="shift-demo__steps">
        {DEMO_STEPS.map((step, index) => {
          const isDone = index < completedCount;
          const isActive = index === activeStepIndex;
          const stateClass = isDone
            ? 'demo-step--done'
            : isActive
              ? 'demo-step--active'
              : 'demo-step--upcoming';

          return (
            <li key={step.id}>
              <button
                type="button"
                className={`demo-step ${stateClass}`}
                onClick={() => handleStepClick(index)}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="demo-step__indicator" aria-hidden="true">
                  {isDone ? (
                    <span className="demo-step__check">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M3.2 8.4L6.5 11.7L12.8 4.8"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span className="demo-step__badge tabular-nums">{index + 1}</span>
                  )}
                </span>

                <span className="demo-step__body">
                  <span className="demo-step__title">{step.title}</span>
                  <span className="demo-step__hint">{step.hint}</span>
                </span>

                <span className="demo-step__status">
                  {isDone ? 'Done' : isActive ? 'Now' : 'Next'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Adaptive Coach Banner / Milestone — announces politely only during manual interaction */}
      <div
        className={`shift-demo__coach${isComplete ? ' shift-demo__coach--milestone' : ''}`}
        aria-live={manualInteraction ? 'polite' : 'off'}
      >
        <span className="shift-demo__coach-tag">
          {isComplete ? 'Milestone Unlocked' : 'Adaptive Prompt'}
        </span>
        <p className="shift-demo__coach-text">{coachMessage}</p>
      </div>
    </section>
  );
}
