// Home Page Selected Works 1:1 Obsidian Shimmer Skeleton

export default function HomeWorksSkeleton() {
  return (
    <div
      className="works-showcase home-works-skeleton"
      aria-busy="true"
      aria-label="Loading selected works"
    >
      {/* Header Skeleton */}
      <div className="works-header">
        <div className="works-header__left">
          <div className="bento-skel home-skel--eyebrow" />
          <div className="bento-skel home-skel--title" />
        </div>
        <div className="bento-skel home-skel--pill" />
      </div>

      {/* Lead Cinema Stage Skeleton */}
      <div className="cinema-lead">
        <div className="bento-skel home-skel--lead" />
        <div className="cinema-lead__foot">
          <div className="home-skel__stack">
            <div className="bento-skel home-skel--sub" />
            <div className="bento-skel home-skel--line" />
          </div>
          <div className="cinema-lead__meta-col">
            <div className="bento-skel home-skel--meta" />
            <div className="bento-skel home-skel--meta" />
            <div className="bento-skel home-skel--meta" />
          </div>
        </div>
      </div>

      {/* Asymmetric 7/5 + 5/7 Masonry Skeleton */}
      <div className="works-masonry">
        <div className="work-editorial work-editorial--wide">
          <div className="bento-skel home-skel--card-wide" />
        </div>
        <div className="work-editorial work-editorial--narrow">
          <div className="bento-skel home-skel--card-narrow" />
        </div>
        <div className="work-editorial work-editorial--narrow">
          <div className="bento-skel home-skel--card-narrow" />
        </div>
        <div className="work-editorial work-editorial--wide">
          <div className="bento-skel home-skel--card-wide" />
        </div>
      </div>
    </div>
  );
}
