"use client";

import { useState } from "react";
import { Link } from "next-view-transitions";

export default function CaseStudyToolbar({ hasProse = false, children }) {
  const [tldr, setTldr] = useState(false);

  return (
    <div className={`case-study-shell ${tldr ? "is-tldr" : ""}`}>
      <div className="case-study-bar">
        <Link href="/portfolio" className="case-study-bar__back" data-cursor-grow>
          <span className="case-study-bar__back-arrow" aria-hidden="true">
            ←
          </span>
          <span>Back to Work</span>
        </Link>

        {hasProse && (
          <button
            type="button"
            role="switch"
            aria-checked={tldr}
            onClick={() => setTldr((prev) => !prev)}
            className={`case-study-bar__tldr ${tldr ? "is-on" : ""}`}
            data-cursor-grow
          >
            <span className="case-study-bar__tldr-label">TL;DR</span>
            <span className="case-study-bar__tldr-hint">
              {tldr ? "Visuals only" : "Hide text"}
            </span>
            <span className="case-study-bar__switch" aria-hidden="true">
              <i />
            </span>
          </button>
        )}
      </div>

      {tldr && (
        <div className="case-study-tldr-banner" role="status">
          <span className="case-study-tldr-banner__dot" aria-hidden="true" />
          <span>TL;DR mode active — showing films &amp; frames only</span>
        </div>
      )}

      {children}
    </div>
  );
}
