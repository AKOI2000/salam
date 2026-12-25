import { Suspense } from "react";
import SelectedWorksLayout from "../_components/SelectedWorksLayout";
import HomeWorksSkeleton from "../_components/HomeWorksSkeleton";

function SelectedWorks() {
  return (
    <section id="selected-works" className="home-section home-works">
      <Suspense fallback={<HomeWorksSkeleton />}>
        <SelectedWorksLayout />
      </Suspense>
    </section>
  );
}

export default SelectedWorks;
