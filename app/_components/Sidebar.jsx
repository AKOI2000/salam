"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  IoGridOutline,
  IoFolderOpenOutline,
  IoBarChartOutline,
  IoPeopleOutline,
  IoGlobeOutline,
  IoChevronForward,
  IoChevronBack,
  IoClose,
} from "react-icons/io5";
import { useDashboard } from "../context/DashboardContext";
import LogoutButton from "./LogoutButton";

const mainLinks = [
  {
    path: "/admin",
    name: "Overview",
    icon: <IoGridOutline />,
    exact: true,
  },
  {
    path: "/admin/projects",
    name: "Projects",
    icon: <IoFolderOpenOutline />,
  },
  {
    path: "/admin/analytics",
    name: "Analytics",
    icon: <IoBarChartOutline />,
  },
  {
    path: "/admin/leads",
    name: "Leads",
    icon: <IoPeopleOutline />,
  },
];

function Sidebar() {
  const {
    sidebarOpen,
    closeSidebar,
    sidebarCollapsed,
    toggleSidebarCollapse,
  } = useDashboard();
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        closeSidebar();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeSidebar]);

  const isActive = (link) =>
    link.exact ? pathname === link.path : pathname.startsWith(link.path);

  return (
    <>
      <div
        className={`dashboard__overlay ${
          sidebarOpen ? "dashboard__overlay--active" : ""
        }`}
        onClick={closeSidebar}
      />

      <aside
        className={`dashboard__sidebar ${
          sidebarOpen ? "dashboard__sidebar--open" : ""
        } ${sidebarCollapsed ? "dashboard__sidebar--collapsed" : ""}`}
      >
        <div className="dashboard__sidebar-top">
          <Link
            href="/admin"
            className="dashboard__brand"
            onClick={closeSidebar}
            data-tooltip="Mo Salam Studio"
          >
            <Image
              src="/MO SALAM-02.png"
              alt="Mo Salam"
              width={117}
              height={70}
              priority
              className="dashboard__brand-logo"
            />
          </Link>

          <button
            type="button"
            className="dashboard__close"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <IoClose />
          </button>
        </div>

        <nav className="dashboard__nav" aria-label="Dashboard navigation">
          {mainLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={closeSidebar}
              data-tooltip={link.name}
              className={`dashboard__nav-link ${
                isActive(link) ? "active" : ""
              }`}
            >
              <span className="dashboard__nav-icon">{link.icon}</span>
              <span className="dashboard__nav-label">{link.name}</span>
            </Link>
          ))}
        </nav>

        <div className="dashboard__sidebar-footer">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            data-tooltip="View Live Site"
            className="dashboard__nav-link"
          >
            <span className="dashboard__nav-icon">
              <IoGlobeOutline />
            </span>
            <span className="dashboard__nav-label">View Site</span>
          </Link>

          <button
            type="button"
            onClick={toggleSidebarCollapse}
            data-tooltip={sidebarCollapsed ? "Expand rail" : "Collapse rail"}
            className="dashboard__nav-link dashboard__collapse-btn"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <span className="dashboard__nav-icon">
              {sidebarCollapsed ? <IoChevronForward /> : <IoChevronBack />}
            </span>
            <span className="dashboard__nav-label">Collapse</span>
          </button>

          <LogoutButton collapsed={sidebarCollapsed} />
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
