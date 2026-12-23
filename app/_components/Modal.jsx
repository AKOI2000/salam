"use client";

import { createContext, useContext, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import { useDashboard } from "@/app/context/DashboardContext";

const ModalContext = createContext();

export function useModal() {
  return useContext(ModalContext);
}

function Modal({ children }) {
  const [openName, setOpenName] = useState("");
  const close = () => setOpenName("");
  const open = setOpenName;

  return (
    <ModalContext.Provider value={{ open, close, openName }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ children, opens: opensWindowName }) {
  const { open } = useContext(ModalContext);
  return children(() => open(opensWindowName));
}

function Window({ children, name: windowName }) {
  const { close, openName } = useContext(ModalContext);
  const dashboard = useDashboard();
  const theme = dashboard?.theme ?? "light";
  const containerRef = useRef();

  useEffect(() => {
    if (windowName !== openName) return;

    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        close();
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        close();
      }
    }

    document.addEventListener("click", handleClick, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, openName, windowName]);

  if (windowName !== openName) return null;

  return createPortal(
    <div className="modal-bg" data-theme={theme}>
      <div className="modal-window" ref={containerRef}>
        <button
          type="button"
          className="modal-btn"
          onClick={close}
          aria-label="Close modal"
        >
          <HiXMark />
        </button>
        <div>{children}</div>
      </div>
    </div>,
    document.body
  );
}

Modal.Open = Open;
Modal.Window = Window;

export default Modal;
