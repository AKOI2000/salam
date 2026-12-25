"use client";

import { usePathname } from "next/navigation";
import { usePostHog } from "posthog-js/react";
import { useEffect, useRef } from "react";
import { isTrackableProductionHost } from "./PostHogProvider";

export default function PostHogPageView() {
  const pathname = usePathname();
  const posthog = usePostHog();
  const lastPath = useRef(null);

  useEffect(() => {
    if (!pathname || !posthog) return;
    if (!isTrackableProductionHost()) return;
    if (pathname.startsWith("/admin") || pathname.startsWith("/login")) return;

    // Deduplicate strictly by pathname so query/hash churn never double-counts
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    posthog.capture("$pageview", {
      $current_url: `${window.location.origin}${pathname}`,
    });
  }, [pathname, posthog]);

  return null;
}
