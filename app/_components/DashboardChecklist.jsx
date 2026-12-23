"use client";

import { useTransition, useState } from "react";
import toast from "react-hot-toast";
import { updateCheckList } from "../_lib/projects-actions";

function DashboardChecklist({
  text,
  hint,
  confirmed = false,
  projectId,
  field,
  slug,
}) {
  const [checked, setChecked] = useState(confirmed);
  const [isPending, startTransition] = useTransition();

  const handleToggle = (nextValue) => {
    const previous = checked;
    setChecked(nextValue);

    startTransition(async () => {
      const result = await updateCheckList(projectId, slug, field, nextValue);
      if (result.success) {
        toast.success(
          field === "published"
            ? nextValue
              ? "Project published"
              : "Project moved to draft"
            : nextValue
              ? "Featured on homepage"
              : "Removed from homepage"
        );
      } else {
        setChecked(previous);
        toast.error(result.error || "Failed to update setting");
      }
    });
  };

  return (
    <label className={`spotlight-toggle ${isPending ? "is-saving" : ""}`}>
      <div className="spotlight-toggle__text">
        <span className="spotlight-toggle__title">{text}</span>
        {hint && <span className="spotlight-toggle__hint">{hint}</span>}
      </div>

      <input
        type="checkbox"
        checked={checked}
        disabled={isPending}
        onChange={(e) => handleToggle(e.target.checked)}
        aria-label={text}
      />
    </label>
  );
}

export default DashboardChecklist;
