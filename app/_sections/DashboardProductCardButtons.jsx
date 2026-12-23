"use client";

import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import Modal from "@/app/_components/Modal";
import ConfirmDelete from "../_components/ConfirmDelete";
import Link from "next/link";
import EditProjectForm from "../_components/EditProjectForm";
import { deleteProject } from "../_lib/projects-actions";

function DashboardProductCardButtons({ product }) {
  return (
    <div className="products-table-row-buttons">
      <Modal>
        <Modal.Open opens="product-edit-modal">
          {(openModal) => (
            <button
              type="button"
              className="btn-dashboard-secondary"
              onClick={openModal}
              title="Edit project details"
              aria-label={`Edit ${product.title}`}
            >
              <FaEdit />
            </button>
          )}
        </Modal.Open>
        <Modal.Window name="product-edit-modal">
          <EditProjectForm product={product} />
        </Modal.Window>

        <Modal.Open opens="product-delete-modal">
          {(openModal) => (
            <button
              type="button"
              className="btn-dashboard-secondary btn-danger"
              onClick={openModal}
              title="Delete project"
              aria-label={`Delete ${product.title}`}
            >
              <MdDeleteForever />
            </button>
          )}
        </Modal.Open>
        <Modal.Window name="product-delete-modal">
          <ConfirmDelete
            resourceName={product.title}
            onConfirm={() => deleteProject(product.id)}
          />
        </Modal.Window>
      </Modal>

      <Link
        href={`/admin/projects/${product.slug}`}
        className="btn-dashboard-secondary"
        title="Open case study editor"
        aria-label={`Open editor for ${product.title}`}
      >
        <IoArrowForward />
      </Link>
    </div>
  );
}

export default DashboardProductCardButtons;
