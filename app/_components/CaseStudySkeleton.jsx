// Public Case Study (/portfolio/[slug]) 1:1 Obsidian Shimmer Skeleton

export default function CaseStudySkeleton() {
  return (
    <div
      className="cs-canvas cs-skeleton"
      aria-busy="true"
      aria-label="Loading case study"
    >
      {/* Full-Bleed Cinema Hero Skeleton */}
      <div className="cs-skel-hero">
        <div className="cs-skel-hero__top">
          <div className="bento-skel cs-skel-pill" />
          <div className="bento-skel cs-skel-pill cs-skel-pill--lg" />
        </div>

        <div className="cs-skel-hero__bottom">
          <div className="bento-skel cs-skel-eyebrow" />
          <div className="cs-skel-hero__grid">
            <div className="bento-skel cs-skel-title" />
            <div className="cs-skel-hero__lines">
              <div className="bento-skel cs-skel-line" />
              <div className="bento-skel cs-skel-line cs-skel-line--short" />
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Production Dossier Skeleton */}
      <div className="cs-skel-dossier">
        <div className="cs-skel-dossier__left">
          <div className="bento-skel cs-skel-eyebrow" />
          <div className="bento-skel cs-skel-heading" />
          <div className="bento-skel cs-skel-heading cs-skel-heading--short" />
          <div className="cs-skel-chips">
            <div className="bento-skel cs-skel-chip" />
            <div className="bento-skel cs-skel-chip" />
          </div>
        </div>

        <div className="bento-skel cs-skel-card" />
      </div>

      {/* Full-Width Cinema Media Stage Skeleton */}
      <div className="cs-skel-stage-wrap">
        <div className="bento-skel cs-skel-stage" />
      </div>
    </div>
  );
}
