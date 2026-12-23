import { IoAdd } from "react-icons/io5";
import { Suspense } from "react";
import DashboardHeading from "@/app/_components/DashboardHeading";
import AddProjectForm from "@/app/_components/AddProjectForm";
import DashboardProjectList from "@/app/_sections/pages/Dashboard/DashboardProjectList";
import ProjectsPageSkeleton from "@/app/_components/ProjectsPageSkeleton";

function page() {
  return (
    <>
      <DashboardHeading
        title="Projects"
        desc="Create, organize, and publish motion case studies on your portfolio."
        action="New Project"
        icon={<IoAdd />}
      >
        <AddProjectForm />
      </DashboardHeading>

      <Suspense fallback={<ProjectsPageSkeleton />}>
        <DashboardProjectList />
      </Suspense>
    </>
  );
}

export default page;
