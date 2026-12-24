// components/Cursor.jsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = null;

    const animate = () => {
      curX += (mouseX - curX) * 0.24;
      curY += (mouseY - curY) * 0.24;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(mouseX - curX) > 0.2 || Math.abs(mouseY - curY) > 0.2) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMouseOver = (e) => {
      if (!(e.target instanceof Element)) return;
      const labelTarget = e.target.closest("[data-cursor-label]");
      if (labelTarget) {
        setLabel(labelTarget.getAttribute("data-cursor-label") || "");
        setIsHovering(true);
        return;
      }
      if (e.target.closest("[data-cursor-grow]")) {
        setLabel("");
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      if (!(e.target instanceof Element)) return;
      const related = e.relatedTarget;
      const stillLabel =
        related instanceof Element
          ? related.closest("[data-cursor-label]")
          : null;
      if (stillLabel) {
        setLabel(stillLabel.getAttribute("data-cursor-label") || "");
        setIsHovering(true);
        return;
      }
      const stillGrow =
        related instanceof Element
          ? related.closest("[data-cursor-grow]")
          : null;
      if (stillGrow) {
        setLabel("");
        setIsHovering(true);
        return;
      }
      setLabel("");
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`cursor ${isHovering ? "big" : ""} ${label ? "has-label" : ""}`}
      aria-hidden="true"
    >
      {label && <span className="cursor__label">{label}</span>}
    </div>
  );
}
