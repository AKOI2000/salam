import AnalyticsDashboard from "@/app/_components/analytics/AnalyticsDashboard";
import DashboardHeading from "@/app/_components/DashboardHeading";

function page() {
  return (
    <>
      <DashboardHeading
        title="Analytics"
        desc="Monthly audience insights, geography, and page engagement powered by PostHog."
      />
      <AnalyticsDashboard />
    </>
  );
}

export default page;
