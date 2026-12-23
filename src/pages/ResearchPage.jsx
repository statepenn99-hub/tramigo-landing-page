import { useState } from 'react';
import { RESEARCH_CATEGORIES, RESEARCH_PAPERS } from '../data/researchData';
import { isPlainLeftClick } from '../hooks/useRouter';

export default function ResearchPage({ navigate }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPapers =
    activeCategory === 'All'
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((paper) => paper.category === activeCategory);

  const handleNav = (e, to) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="subpage">
      <section className="subpage-hero" aria-labelledby="research-page-heading">
        <div className="container">
          <span className="eyebrow">Research &amp; Citations</span>
          <h1 id="research-page-heading" className="subpage-title">
            Foundational studies behind our mission.
          </h1>
          <p className="subpage-lead">
            Tramigo.AI is grounded in peer-reviewed research on inclusive community employment,
            meaningful choice-making, and evidence-based practitioner frameworks for individuals
            with intellectual and developmental disabilities.
          </p>

          {/* Interactive Category Filter Chips */}
          <div className="filter-bar" role="group" aria-label="Filter research citations by topic">
            {RESEARCH_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? RESEARCH_PAPERS.length
                  : RESEARCH_PAPERS.filter((p) => p.category === category).length;
              const isSelected = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip${isSelected ? ' filter-chip--active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category === 'All' ? `All (${count})` : category}</span>
                  {category !== 'All' && (
                    <span className="filter-chip__count tabular-nums">{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band--tint research-list-section" aria-label="Citations list">
        <div className="container">
          <p className="research-count tabular-nums" aria-live="polite">
            Showing {filteredPapers.length} of {RESEARCH_PAPERS.length} foundational{' '}
            {filteredPapers.length === 1 ? 'study' : 'studies'}
          </p>

          <ul className="citations-grid">
            {filteredPapers.map((paper, index) => (
              <li key={paper.id}>
                <article className="citation-card card-lift">
                  <div className="citation-card__meta">
                    <span className="citation-card__num tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="citation-card__cat">{paper.category}</span>
                  </div>

                  <h2 className="citation-card__title">
                    <a href={paper.url} target="_blank" rel="noopener noreferrer">
                      {paper.title}
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </h2>

                  <p className="citation-card__author">by {paper.author}</p>
                  <p className="citation-card__context">{paper.context}</p>

                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="citation-card__link"
                  >
                    Read publication <span aria-hidden="true">↗</span>
                    <span className="sr-only"> — {paper.title} (opens in new tab)</span>
                  </a>
                </article>
              </li>
            ))}
          </ul>

          {/* Bottom Collaboration Callout */}
          <div className="subpage-callout on-dark">
            <div>
              <span className="eyebrow eyebrow--on-dark">Research Collaboration</span>
              <h2 className="subpage-callout__title">
                Interested in piloting or evaluating Tramigo.AI?
              </h2>
              <p className="subpage-callout__body">
                We welcome partnerships with university researchers, vocational rehabilitation
                specialists, and community employment teams.
              </p>
            </div>
            <div className="subpage-callout__actions">
              <a
                href="/early-access"
                className="btn btn--white"
                onClick={(e) => handleNav(e, '/early-access')}
              >
                Connect With Our Team <span aria-hidden="true">→</span>
              </a>
              <a
                href="/"
                className="btn btn--outline-dark"
                onClick={(e) => handleNav(e, '/')}
              >
                <span aria-hidden="true">←</span> Back to Home
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
