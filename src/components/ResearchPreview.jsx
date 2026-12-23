import { RESEARCH_PAPERS } from '../data/researchData';
import { isPlainLeftClick } from '../hooks/useRouter';

const RESEARCH_THEMES = [
  'Employment Outcomes & Services',
  'Choice-Making & Self-Determination',
  'Practitioner Frameworks',
];

export default function ResearchPreview({ navigate }) {
  const featuredPapers = RESEARCH_PAPERS.filter((paper) => paper.featured);

  return (
    <section className="band band--canvas research-preview" aria-labelledby="research-preview-heading">
      <div className="container">
        <div className="research-preview__layout">
          <div className="research-preview__intro" data-reveal>
            <span className="eyebrow">Grounded in Science</span>
            <h2 id="research-preview-heading" className="section-title">
              Built on peer-reviewed research.
            </h2>
            <p className="section-intro">
              Every visual checklist, choice prompt, and adaptive fade-out curve in Tramigo.AI is
              informed by published special education, behavioral science, and inclusive employment
              research.
            </p>

            <ul className="theme-chips" aria-label="Research focus areas">
              {RESEARCH_THEMES.map((theme) => (
                <li key={theme} className="theme-chip">
                  {theme}
                </li>
              ))}
            </ul>

            <a
              href="/research"
              className="btn btn--secondary"
              onClick={(e) => {
                if (!isPlainLeftClick(e)) return;
                e.preventDefault();
                navigate('/research');
              }}
            >
              Explore All 6 Research Citations <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="research-preview__cards">
            {featuredPapers.map((paper) => (
              <article key={paper.id} className="citation-preview-card card-lift" data-reveal>
                <span className="citation-preview-card__cat">{paper.category}</span>
                <h3 className="citation-preview-card__title">
                  <a href={paper.url} target="_blank" rel="noopener noreferrer">
                    {paper.title}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </h3>
                <p className="citation-preview-card__author">{paper.author}</p>
                <p className="citation-preview-card__context">{paper.context}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
