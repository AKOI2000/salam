import { Suspense } from "react";
import SelectedWorksPortfolio from "../_components/SelectedWorksPortfolio";
import SelectedWorksSkeleton from "../_components/SelectedWorksSkeleton";

function WorksHero() {
  return (
    <div className="works-canvas">
      <Suspense fallback={<SelectedWorksSkeleton />}>
        <SelectedWorksPortfolio />
      </Suspense>
    </div>
  );
}

export default WorksHero;
