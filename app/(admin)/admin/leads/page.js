import DashboardHeading from "@/app/_components/DashboardHeading";
import LeadsPageSkeleton from "@/app/_components/LeadsPageSkeleton";
import DashboardLeadsContent from "@/app/_sections/pages/Dashboard/DashboardLeadsContent";
import { Suspense } from "react";

function page() {
  return (
    <>
      <DashboardHeading
        title="Leads"
        desc="Track incoming client inquiries and move prospects from new to converted."
      />

      <Suspense fallback={<LeadsPageSkeleton />}>
        <DashboardLeadsContent />
      </Suspense>
    </>
  );
}

export default page;
