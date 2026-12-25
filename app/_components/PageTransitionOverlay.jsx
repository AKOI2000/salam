"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useMotionPreference } from "@/app/context/MotionContext";

const EASE = [0.76, 0, 0.24, 1];

function getSceneLabel(pathname) {
  if (pathname === "/") return "SCENE // 01 INDEX";
  if (pathname === "/about") return "SCENE // 03 ABOUT";
  if (pathname === "/portfolio") return "SCENE // 02 WORK";
  if (pathname.startsWith("/portfolio/")) {
    const slug = pathname.replace("/portfolio/", "").replace(/-/g, " ");
    return `CASE // ${slug.slice(0, 24).toUpperCase()}`;
  }
  return "SCENE // STUDIO";
}

export default function PageTransitionOverlay() {
  const pathname = usePathname();
  const { motionPaused } = useMotionPreference();
  const prevPathRef = useRef(pathname);
  const [transitionKey, setTransitionKey] = useState(null);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    if (motionPaused) return;

    const id = `${pathname}-${Date.now()}`;
    const startRaf = requestAnimationFrame(() => setTransitionKey(id));
    const timer = setTimeout(() => {
      setTransitionKey((curr) => (curr === id ? null : curr));
    }, 820);

    return () => {
      cancelAnimationFrame(startRaf);
      clearTimeout(timer);
    };
  }, [pathname, motionPaused]);

  const label = getSceneLabel(pathname);

  return (
    <AnimatePresence>
      {transitionKey && (
        <div
          key={transitionKey}
          className="route-playhead"
          aria-hidden="true"
        >
          <motion.div
            className="route-playhead__beam"
            initial={{ y: "100vh", opacity: 0.95 }}
            animate={{ y: "-4vh", opacity: [1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.76, ease: EASE }}
          />
          <motion.div
            className="route-playhead__tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: [0, 1, 1, 0], y: [12, 0, 0, -6] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.76, times: [0, 0.18, 0.76, 1], ease: EASE }}
          >
            <span className="route-playhead__dot" />
            <span>{label}</span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
