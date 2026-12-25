// app/context/PostHogProvider.jsx
"use client";

import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { useEffect } from "react";

const ALLOWED_PROD_HOSTS = new Set(["www.moosalam.com", "moosalam.com"]);
let phInitialized = false;

export function isTrackableProductionHost() {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV !== "production") return false;
  if (navigator.webdriver) return false;
  return ALLOWED_PROD_HOSTS.has(window.location.hostname.toLowerCase());
}

export default function PostHogProvider({ children }) {
  useEffect(() => {
    if (phInitialized) return;
    if (!isTrackableProductionHost()) return;

    const key = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
    if (!key) return;

    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      capture_pageview: false, // fired once per public route in PostHogPageView
      capture_pageleave: true,
      autocapture: false,
      person_profiles: "identified_only",
    });

    phInitialized = true;
  }, []);

  return <PHProvider client={posthog}>{children}</PHProvider>;
}
