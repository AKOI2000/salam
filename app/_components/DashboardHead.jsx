"use client";

import Link from "next/link";
import Image from "next/image";
import {
  IoMenuOutline,
  IoSunnyOutline,
  IoMoonOutline,
  IoArrowUpOutline,
} from "react-icons/io5";
import { useDashboard } from "../context/DashboardContext";

function DashboardHead() {
  const { openSidebar, theme, toggleTheme } = useDashboard();

  return (
    <header className="dashboard__header">
      <div className="dashboard__header-left">
        <button
          type="button"
          className="dashboard__menu"
          onClick={openSidebar}
          aria-label="Open navigation"
        >
          <IoMenuOutline />
        </button>

        <div className="dashboard__welcome">
          <span className="dashboard__welcome-prefix">Welcome to</span>
          <span className="dashboard__welcome-brand">Salam Studio</span>
        </div>
      </div>

      <div className="dashboard__header-right">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="dashboard__site-pill"
        >
          <span>Live Site</span>
          <IoArrowUpOutline className="dashboard__site-pill-arrow" />
        </Link>

        <button
          type="button"
          className="dashboard__theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <IoSunnyOutline /> : <IoMoonOutline />}
          <span className="dashboard__theme-label">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </button>

        <div className="dashboard__profile">
          <div className="dashboard__avatar">
            <Image
              src="/Salam.png"
              alt="Mo Salam"
              width={64}
              height={64}
            />
          </div>
          <div className="dashboard__profile-info">
            <span className="dashboard__profile-name">Mo Salam</span>
            <span className="dashboard__profile-role">Creative Director</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHead;
