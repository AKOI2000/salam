"use client";

import Link from "next/link";
import { IoArrowBack, IoArrowUpOutline } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import Modal from "@/app/_components/Modal";
import EditProjectForm from "@/app/_components/EditProjectForm";

export default function ProjectEditorHeader({ project }) {
  return (
    <div className="project-editor-header">
      <div className="project-editor-header__left">
        <Link href="/admin/projects" className="dashboard-head__back">
          <IoArrowBack />
          <span>Back to Projects</span>
        </Link>

        <div className="project-editor-header__title-row">
          <h2>{project.title}</h2>
          <div className="project-editor-header__badges">
            <span
              className={`status-pill ${project.published ? "published" : "draft"}`}
            >
              {project.published ? "Published" : "Draft"}
            </span>
            {project.featured && (
              <span className="status-pill featured">Featured</span>
            )}
          </div>
        </div>

        <p className="project-editor-header__sub">
          {project.excerpt ||
            "Build case study content blocks, update metadata, and control visibility."}
        </p>
      </div>

      <div className="project-editor-header__actions">
        {project.published && (
          <Link
            href={`/portfolio/${project.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dashboard-tertiary small"
          >
            <span>View Live</span>
            <IoArrowUpOutline className="project-editor-header__ext-arrow" />
          </Link>
        )}

        <Modal>
          <Modal.Open opens="edit-project-details">
            {(openModal) => (
              <button
                type="button"
                className="btn-dashboard-primary small"
                onClick={openModal}
              >
                <FaEdit />
                <span>Edit Details</span>
              </button>
            )}
          </Modal.Open>

          <Modal.Window name="edit-project-details">
            <EditProjectForm product={project} />
          </Modal.Window>
        </Modal>
      </div>
    </div>
  );
}
