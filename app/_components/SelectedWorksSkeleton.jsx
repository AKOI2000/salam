function SelectedWorksSkeleton() {
  return (
    <div className="works-page works-page--skeleton" aria-busy="true" aria-label="Loading portfolio works">
      <div className="works-bar">
        <div className="works-bar__left">
          <div className="bento-skel bento-skel--eyebrow" />
          <div className="bento-skel bento-skel--title" />
        </div>
        <div className="bento-skel bento-skel--toggle" />
      </div>

      <div className="bento-wall bento-wall--skeleton">
        <div className="bento-tile bento-tile--lead bento-skel" />
        <div className="bento-tile bento-tile--side bento-skel" />
        <div className="bento-tile bento-tile--side bento-skel" />
        <div className="bento-tile bento-tile--half bento-skel" />
        <div className="bento-tile bento-tile--half bento-skel" />
      </div>
    </div>
  );
}

export default SelectedWorksSkeleton;
