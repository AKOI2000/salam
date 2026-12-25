"use client";

import { useEffect } from "react";

/**
 * Automatically plays an ambient preview <video> only when it is visible in the viewport
 * and motion is not paused, pausing immediately offscreen to save bandwidth and GPU decoding.
 */
export function useInViewVideo(videoRef, { enabled = true, paused = false } = {}) {
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (!enabled || paused) {
      vid.pause();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      vid.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    );

    observer.observe(vid);
    return () => observer.disconnect();
  }, [videoRef, enabled, paused]);
}
