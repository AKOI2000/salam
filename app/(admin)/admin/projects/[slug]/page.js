import DashboardProjectContent from "@/app/_sections/pages/Dashboard/DashboardProjectContent";
import ProjectPageSkeleton from "@/app/_components/ProjectPageSkeleton";
import { Suspense } from "react";

async function page({ params }) {
  const { slug } = await params;

  return (
    <Suspense fallback={<ProjectPageSkeleton />}>
      <DashboardProjectContent slug={slug} />
    </Suspense>
  );
}

export default page;
