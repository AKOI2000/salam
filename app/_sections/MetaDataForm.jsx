"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { saveMetaData } from "@/app/_lib/project-metadata-actions";
import { formatTimeline } from "@/app/_lib/formatTimeline";

function MetaDataForm({ params, metadata, id }) {
  const [isPending, startTransition] = useTransition();

  const rawExistingTimeline = metadata?.timeline
    ? String(metadata.timeline).trim()
    : "";
  const isLegacyTimeline =
    Boolean(rawExistingTimeline) && !/^[1-9]\d*$/.test(rawExistingTimeline);

  const [timelineInput, setTimelineInput] = useState(
    isLegacyTimeline ? "" : rawExistingTimeline
  );

  const deliverablesText = Array.isArray(metadata?.deliverables)
    ? metadata.deliverables.join(", ")
    : "";
  const toolsText = Array.isArray(metadata?.tools)
    ? metadata.tools.join(", ")
    : "";

  const previewLabel = formatTimeline(timelineInput, { fallback: null });

  function handleTimelineChange(e) {
    // Strip any non-digit characters (supports paste sanitization too)
    const digitsOnly = e.target.value.replace(/\D+/g, "");
    setTimelineInput(digitsOnly);
  }

  function handleTimelineKeyDown(e) {
    if (["e", "E", "+", "-", ".", ","].includes(e.key)) {
      e.preventDefault();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await saveMetaData(formData);
      if (result.success) {
        toast.success("Metadata saved");
      } else {
        toast.error(result.error || "Could not save metadata");
      }
    });
  }

  return (
    <div className="dashboard-metadata-box">
      <div className="dashboard-metadata-box__head">
        <h3>Project Metadata</h3>
        <p>Displayed in the credits strip beneath the case study hero.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-box">
          <label htmlFor="meta-client">Client</label>
          <input
            id="meta-client"
            type="text"
            name="client"
            placeholder="e.g. Visa, Hennessy"
            defaultValue={metadata?.client || ""}
          />
        </div>

        <div className="input-box">
          <label htmlFor="meta-role">Role</label>
          <input
            id="meta-role"
            type="text"
            name="role"
            placeholder="e.g. Motion Director, 3D Lead"
            defaultValue={metadata?.role || ""}
          />
        </div>

        <div className="input-box">
          <label htmlFor="meta-timeline">Timeline (weeks)</label>
          <div className="input-with-unit">
            <input
              id="meta-timeline"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              name="timeline"
              placeholder="e.g. 4"
              value={timelineInput}
              onChange={handleTimelineChange}
              onKeyDown={handleTimelineKeyDown}
            />
            <span className="input-with-unit__suffix" aria-hidden="true">
              {timelineInput === "1" ? "week" : "weeks"}
            </span>
          </div>
          <small>
            Numbers only in weeks (e.g. 1 → 1 week, 4 → 4 weeks, 52 → 52 weeks).
            {previewLabel ? ` Shows as: ${previewLabel}.` : ""}
          </small>
          {isLegacyTimeline && !timelineInput && (
            <small>
              Currently saved as &ldquo;{rawExistingTimeline}&rdquo; — enter the
              number of weeks (e.g. 52) to update.
            </small>
          )}
        </div>

        <div className="input-box">
          <label htmlFor="meta-deliverables">Deliverables</label>
          <input
            id="meta-deliverables"
            type="text"
            name="deliverables"
            placeholder="Brand film, Social cutdowns, Styleframes"
            defaultValue={deliverablesText}
          />
          <small>Separate multiple items with commas</small>
        </div>

        <div className="input-box">
          <label htmlFor="meta-tools">Tools Used</label>
          <input
            id="meta-tools"
            type="text"
            name="tools"
            placeholder="After Effects, Cinema 4D, Figma"
            defaultValue={toolsText}
          />
          <small>Separate multiple tools with commas</small>
        </div>

        <input type="hidden" name="project_id" value={id} />
        <input type="hidden" name="slug" value={params} />

        <div className="input-box">
          <button
            type="submit"
            className="btn-dashboard-primary"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save Metadata"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default MetaDataForm;
