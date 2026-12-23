"use client";

import { IoAdd } from "react-icons/io5";
import Modal from "./Modal";
import AddProjectForm from "./AddProjectForm";

function QuickActionClient() {
  return (
    <Modal>
      <Modal.Open opens="addProject">
        {(openModal) => (
          <button
            type="button"
            className="spotlight-cta"
            onClick={openModal}
          >
            <IoAdd />
            <span>Create New Project</span>
          </button>
        )}
      </Modal.Open>

      <Modal.Window name="addProject">
        <AddProjectForm />
      </Modal.Window>
    </Modal>
  );
}

export default QuickActionClient;
