// app/context/DashboardContext.jsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";

const THEME_STORAGE_KEY = "salam-dashboard-theme";
const RAIL_STORAGE_KEY = "salam-dashboard-rail-collapsed";

const listeners = new Set();

function emitStoreChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(callback) {
  listeners.add(callback);
  const handleStorage = (e) => {
    if (e.key === THEME_STORAGE_KEY || e.key === RAIL_STORAGE_KEY) {
      callback();
    }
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

function getThemeSnapshot() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getRailSnapshot() {
  try {
    const saved = window.localStorage.getItem(RAIL_STORAGE_KEY);
    // Default to slim icon rail (collapsed = true) on desktop
    return saved === "false" ? false : true;
  } catch {
    return true;
  }
}

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    () => "light"
  );

  const sidebarCollapsed = useSyncExternalStore(
    subscribe,
    getRailSnapshot,
    () => true
  );

  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {}
    emitStoreChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  const toggleSidebarCollapse = useCallback(() => {
    const current = getRailSnapshot();
    try {
      window.localStorage.setItem(RAIL_STORAGE_KEY, String(!current));
    } catch {}
    emitStoreChange();
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        sidebarOpen,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        sidebarCollapsed,
        toggleSidebarCollapse,
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardContext);
}
