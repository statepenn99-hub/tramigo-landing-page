import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const RING_RADIUS = 28;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function AnimatedStatCard({ className, prefersReduced, children }) {
  const cardRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [animProgress, setAnimProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return undefined;

    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => {
        setHasEntered(true);
        setAnimProgress(1);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  useEffect(() => {
    if (!hasEntered || prefersReduced) return undefined;

    let rafId = 0;
    const duration = 1150;
    const start = performance.now();

    const tick = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setAnimProgress(eased);
      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasEntered, prefersReduced]);

  const progress = prefersReduced ? 1 : animProgress;

  return (
    <article ref={cardRef} className={className} data-reveal>
      {children(progress)}
    </article>
  );
}

export default function OpportunityGap() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      className="band band--tint opportunity-section"
      aria-labelledby="opportunity-heading"
    >
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">The Opportunity Gap</span>
          <h2 id="opportunity-heading" className="section-title">
            Millions want to work. The system hasn’t caught up.
          </h2>
          <p className="section-intro">
            Across the United States, adults with intellectual and developmental disabilities
            overwhelmingly want community jobs—yet face steep barriers to fair wages and
            accessible on-the-job support.
          </p>
        </div>

        {/* Row 1: 3-up on laptop, 1-col on mobile */}
        <div className="stats-grid stats-grid--top">
          {/* Card 1: 12 Million */}
          <AnimatedStatCard className="stat-card card-lift" prefersReduced={prefersReduced}>
            {(progress) => {
              const adultsMillions = Math.round(12 * progress);
              return (
                <>
                  <div className="stat-card__top">
                    <span className="stat-card__label">Working-Age Adults</span>
                    <p className="stat-card__value tabular-nums">
                      <span aria-hidden="true">{adultsMillions} Million</span>
                      <span className="sr-only">12 Million</span>
                    </p>
                  </div>

                  <div className="unit-bars" aria-hidden="true">
                    {Array.from({ length: 12 }, (_, idx) => {
                      const active = progress >= (idx + 0.5) / 12;
                      return (
                        <span
                          key={idx}
                          className={`unit-bars__bar${active ? ' unit-bars__bar--active' : ''}`}
                          style={{
                            '--bar-height': `${48 + (idx % 4) * 14}%`,
                            transitionDelay: prefersReduced ? '0ms' : `${idx * 35}ms`,
                          }}
                        />
                      );
                    })}
                  </div>

                  <p className="stat-card__desc">
                    Working-age adults in the US have a cognitive or intellectual disability.
                  </p>
                </>
              );
            }}
          </AnimatedStatCard>

          {/* Card 2: 75% */}
          <AnimatedStatCard className="stat-card card-lift" prefersReduced={prefersReduced}>
            {(progress) => {
              const desirePct = Math.round(75 * progress);
              const desireDashOffset = RING_CIRCUMFERENCE * (1 - 0.75 * progress);
              return (
                <>
                  <div className="stat-card__ring-row">
                    <div>
                      <span className="stat-card__label">Desire to Work</span>
                      <p className="stat-card__value stat-card__value--warm tabular-nums">
                        <span aria-hidden="true">{desirePct}%</span>
                        <span className="sr-only">75%</span>
                      </p>
                    </div>
                    <svg
                      className="stat-ring"
                      width="72"
                      height="72"
                      viewBox="0 0 72 72"
                      aria-hidden="true"
                    >
                      <circle className="stat-ring__track" cx="36" cy="36" r={RING_RADIUS} />
                      <circle
                        className="stat-ring__fill stat-ring__fill--warm"
                        cx="36"
                        cy="36"
                        r={RING_RADIUS}
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={desireDashOffset}
                      />
                    </svg>
                  </div>

                  <div className="stat-meter" aria-hidden="true">
                    <div
                      className="stat-meter__fill stat-meter__fill--warm"
                      style={{ transform: `scaleX(${0.75 * progress})` }}
                    />
                  </div>

                  <p className="stat-card__desc">
                    Individuals with intellectual disabilities would like to work.
                  </p>
                </>
              );
            }}
          </AnimatedStatCard>

          {/* Card 3: 20% */}
          <AnimatedStatCard className="stat-card card-lift" prefersReduced={prefersReduced}>
            {(progress) => {
              const workforcePct = Math.round(20 * progress);
              const workforceDashOffset = RING_CIRCUMFERENCE * (1 - 0.2 * progress);
              return (
                <>
                  <div className="stat-card__ring-row">
                    <div>
                      <span className="stat-card__label">Workforce Participation</span>
                      <p className="stat-card__value stat-card__value--primary tabular-nums">
                        <span aria-hidden="true">{workforcePct}%</span>
                        <span className="sr-only">20%</span>
                      </p>
                    </div>
                    <svg
                      className="stat-ring"
                      width="72"
                      height="72"
                      viewBox="0 0 72 72"
                      aria-hidden="true"
                    >
                      <circle className="stat-ring__track" cx="36" cy="36" r={RING_RADIUS} />
                      <circle
                        className="stat-ring__fill stat-ring__fill--primary"
                        cx="36"
                        cy="36"
                        r={RING_RADIUS}
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={workforceDashOffset}
                      />
                    </svg>
                  </div>

                  <div className="stat-meter" aria-hidden="true">
                    <div
                      className="stat-meter__fill stat-meter__fill--primary"
                      style={{ transform: `scaleX(${0.2 * progress})` }}
                    />
                  </div>

                  <p className="stat-card__desc">
                    People with a disability in the workforce. Half are in sheltered workplaces.
                  </p>
                </>
              );
            }}
          </AnimatedStatCard>
        </div>

        {/* Row 2: 2-up on laptop/tablet, 1-col on mobile */}
        <div className="stats-grid stats-grid--bottom">
          {/* Card 4: $2 / hour */}
          <AnimatedStatCard className="stat-card card-lift" prefersReduced={prefersReduced}>
            {(progress) => {
              const wageDisplay =
                progress >= 1 ? '$2 / hour' : `$${(2 * progress).toFixed(2)} / hr`;
              return (
                <>
                  <div className="stat-card__top">
                    <span className="stat-card__label">Sheltered Work Mean Pay</span>
                    <p className="stat-card__value tabular-nums">
                      <span aria-hidden="true">{wageDisplay}</span>
                      <span className="sr-only">$2 / hour</span>
                    </p>
                  </div>

                  <div className="wage-compare" aria-hidden="true">
                    <div className="wage-compare__row">
                      <span className="wage-compare__name">Sheltered pay</span>
                      <span className="wage-compare__tag tabular-nums">$2/hr</span>
                      <div className="wage-compare__track">
                        <div
                          className="wage-compare__bar wage-compare__bar--warm"
                          style={{ transform: `scaleX(${0.15 * progress})` }}
                        />
                      </div>
                    </div>
                    <div className="wage-compare__row">
                      <span className="wage-compare__name">Community job fair wage</span>
                      <span className="wage-compare__tag tabular-nums">Fair pay</span>
                      <div className="wage-compare__track">
                        <div
                          className="wage-compare__bar wage-compare__bar--primary"
                          style={{ transform: `scaleX(${0.92 * progress})` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="stat-card__desc">Mean pay in sheltered work environments.</p>
                </>
              );
            }}
          </AnimatedStatCard>

          {/* Card 5: $1.6 Billion+ Deep Forest Impact Card */}
          <AnimatedStatCard
            className="stat-card stat-card--impact on-dark card-lift"
            prefersReduced={prefersReduced}
          >
            {(progress) => {
              const untappedBillions = (1.6 * progress).toFixed(1);
              return (
                <>
                  <div className="stat-card__top">
                    <span className="stat-card__label stat-card__label--on-dark">
                      Untapped Economic Potential
                    </span>
                    <p className="stat-card__value stat-card__value--on-dark tabular-nums">
                      <span aria-hidden="true">${untappedBillions} Billion+</span>
                      <span className="sr-only">$1.6 Billion+</span>
                    </p>
                  </div>

                  <div className="stat-meter stat-meter--dark" aria-hidden="true">
                    <div
                      className="stat-meter__fill stat-meter__fill--gradient"
                      style={{ transform: `scaleX(${0.86 * progress})` }}
                    />
                  </div>

                  <p className="stat-card__desc stat-card__desc--on-dark">
                    In untapped wages due to underemployment. Talent is not what is missing.
                    Accessible, adaptive support is.
                  </p>
                </>
              );
            }}
          </AnimatedStatCard>
        </div>
      </div>
    </section>
  );
}
