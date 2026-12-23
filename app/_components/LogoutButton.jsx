// app/_components/LogoutButton.jsx
"use client";

import { useTransition } from "react";
import { IoLogOutOutline } from "react-icons/io5";
import { logout } from "@/app/_lib/auth-actions";
import toast from "react-hot-toast";

function LogoutButton({ collapsed = false }) {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logout();
      if (result?.error) toast.error(result.error);
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isPending}
      data-tooltip={isPending ? "Signing out..." : "Sign out"}
      aria-label="Sign out"
      className={`dashboard__nav-link dashboard__logout-btn ${
        collapsed ? "is-collapsed" : ""
      }`}
    >
      <span className="dashboard__nav-icon">
        <IoLogOutOutline />
      </span>
      <span className="dashboard__nav-label">
        {isPending ? "Signing out..." : "Sign out"}
      </span>
    </button>
  );
}

export default LogoutButton;
