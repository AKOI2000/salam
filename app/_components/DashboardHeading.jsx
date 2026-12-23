"use client";

import Link from "next/link";
import { IoArrowBack } from "react-icons/io5";
import Modal from "@/app/_components/Modal";

function DashboardHeading({
  title,
  desc,
  action,
  icon,
  backHref,
  backLabel,
  children,
}) {
  return (
    <div className="dashboard-heading_flex">
      <div className="dashboard-head">
        {backHref && (
          <Link href={backHref} className="dashboard-head__back">
            <IoArrowBack />
            <span>{backLabel || "Back"}</span>
          </Link>
        )}
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {action && (
        <Modal>
          <Modal.Open opens={action}>
            {(openModal) => (
              <button
                type="button"
                className="btn-dashboard-primary btn-dashboard-accent"
                onClick={openModal}
              >
                {icon} {action}
              </button>
            )}
          </Modal.Open>

          <Modal.Window name={action}>{children}</Modal.Window>
        </Modal>
      )}
    </div>
  );
}

export default DashboardHeading;
