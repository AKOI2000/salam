// components/Cursor.jsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let rafId = null;

    const updatePosition = () => {
      rafId = null;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseOver = (e) => {
      if (e.target instanceof Element && e.target.closest("[data-cursor-grow]")) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      if (e.target instanceof Element && e.target.closest("[data-cursor-grow]")) {
        const related = e.relatedTarget;
        if (!(related instanceof Element && related.closest("[data-cursor-grow]"))) {
          setIsHovering(false);
        }
      }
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
      className={`cursor ${isHovering ? "big" : ""}`}
    />
  );
}
