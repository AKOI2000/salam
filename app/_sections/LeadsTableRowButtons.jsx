"use client";

import { MdDeleteForever } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import Modal from "@/app/_components/Modal";
import ConfirmDelete from "../_components/ConfirmDelete";
import LeadsDetail from "./LeadsDetail";
import { deleteLead } from "../_lib/leads-actions";

function LeadsTableRowButtons({ data }) {
  return (
    <div className="products-table-row-buttons">
      <Modal>
        <Modal.Open opens="lead-detail-modal">
          {(openModal) => (
            <button
              type="button"
              className="btn-dashboard-secondary"
              onClick={openModal}
              title="View lead & update status"
              aria-label={`View lead from ${data.name}`}
            >
              <IoEyeOutline />
            </button>
          )}
        </Modal.Open>

        <Modal.Window name="lead-detail-modal">
          <LeadsDetail data={data} />
        </Modal.Window>

        <Modal.Open opens="lead-delete-modal">
          {(openModal) => (
            <button
              type="button"
              className="btn-dashboard-secondary btn-danger"
              onClick={openModal}
              title="Delete lead"
              aria-label={`Delete lead from ${data.name}`}
            >
              <MdDeleteForever />
            </button>
          )}
        </Modal.Open>

        <Modal.Window name="lead-delete-modal">
          <ConfirmDelete
            resourceName="lead"
            onConfirm={() => deleteLead(data.id)}
          />
        </Modal.Window>
      </Modal>
    </div>
  );
}

export default LeadsTableRowButtons;
