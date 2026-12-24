"use client";

import { useSyncExternalStore } from "react";

let currentClock = "00:00:00";
const listeners = new Set();
let timer = null;

function formatLagosTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "00:00:00";
  }
}

function subscribe(callback) {
  listeners.add(callback);
  if (!timer && typeof window !== "undefined") {
    currentClock = formatLagosTime();
    timer = window.setInterval(() => {
      currentClock = formatLagosTime();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };
}

function getSnapshot() {
  if (currentClock === "00:00:00" && typeof window !== "undefined") {
    currentClock = formatLagosTime();
  }
  return currentClock;
}

export default function LiveClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, () => "--:--:--");
  return <span className="hero-clock">LAGOS, NG · {time} WAT</span>;
}
