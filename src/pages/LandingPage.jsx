import GuidedShiftDemo from '../components/GuidedShiftDemo';
import OpportunityGap from '../components/OpportunityGap';
import RisingDeckSection from '../components/RisingDeckSection';
import BuildExperiences from '../components/BuildExperiences';
import ResearchPreview from '../components/ResearchPreview';
import PreFooterCta from '../components/PreFooterCta';
import { isPlainLeftClick } from '../hooks/useRouter';

export default function LandingPage({ navigate }) {
  const handleNav = (e, to) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <>
      {/* 50/50 Light Crisp Split Hero */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Inclusive Employment • Adaptive AI</span>
            <h1 id="hero-heading" className="hero-title">
              Everyone deserves meaningful work.
            </h1>
            <p className="hero-lead">
              Tramigo.AI facilitates inclusive, community-based employment for individuals with
              intellectual and developmental disabilities. Our adaptive, AI-driven support platform
              helps participants secure meaningful jobs and master their roles with confidence.
            </p>
            <div className="hero-actions">
              <a
                href="/early-access"
                className="btn btn--primary"
                onClick={(e) => handleNav(e, '/early-access')}
              >
                Request Early Access <span aria-hidden="true">→</span>
              </a>
              <a
                href="/research"
                className="btn btn--secondary"
                onClick={(e) => handleNav(e, '/research')}
              >
                Explore Our Research
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <GuidedShiftDemo />
          </div>
        </div>
      </section>

      <OpportunityGap />
      <RisingDeckSection />
      <BuildExperiences />
      <ResearchPreview navigate={navigate} />
      <PreFooterCta navigate={navigate} />
    </>
  );
}
