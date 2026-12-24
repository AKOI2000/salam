"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "salam-motion-paused";
const listeners = new Set();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(callback) {
  listeners.add(callback);
  const handleStorage = (e) => {
    if (e.key === STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getSnapshot() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "true") return true;
    if (saved === "false") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  } catch {
    return false;
  }
}

const MotionContext = createContext({
  motionPaused: false,
  toggleMotionPaused: () => {},
});

export function MotionProvider({ children }) {
  const motionPaused = useSyncExternalStore(subscribe, getSnapshot, () => false);

  const toggleMotionPaused = useCallback(() => {
    const next = !getSnapshot();
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {}
    emit();
  }, []);

  return (
    <MotionContext.Provider value={{ motionPaused, toggleMotionPaused }}>
      <div
        className="public-shell"
        data-motion={motionPaused ? "paused" : "running"}
      >
        {children}
      </div>
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
