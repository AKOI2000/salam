// app/(admin)/admin/layout.js
import { redirect } from "next/navigation";
import "@/app/index.css";
import { DashboardProvider } from "@/app/context/DashboardContext";
import DashboardShell from "@/app/_components/DashboardShell";
import { getSession } from "@/lib/session";

export const metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Dashboard",
  },
  description: "Admin Dashboard || Salam",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <DashboardProvider>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProvider>
  );
}
