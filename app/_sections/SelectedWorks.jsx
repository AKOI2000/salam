import { Suspense } from "react";
import SelectedWorksLayout from "../_components/SelectedWorksLayout";
import SelectedWorksSkeleton from "../_components/SelectedWorksSkeleton";

function SelectedWorks() {
  return (
    <section id="selected-works" className="home-section home-works">
      <Suspense fallback={<SelectedWorksSkeleton />}>
        <SelectedWorksLayout />
      </Suspense>
    </section>
  );
}

export default SelectedWorks;
