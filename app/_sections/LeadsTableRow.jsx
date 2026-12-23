import LeadsTableRowButtons from "./LeadsTableRowButtons";
import { formatDistanceToNow } from "date-fns";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function LeadsTableRow({ data }) {
  const date = new Date(data?.createdAt);
  const formattedDate = Number.isNaN(date.getTime())
    ? "—"
    : formatDistanceToNow(date, { addSuffix: true });

  return (
    <div className="leads-table-row">
      <div className="lead-person">
        <span className="lead-person__avatar" aria-hidden="true">
          {getInitials(data.name)}
        </span>
        <div className="lead-person__info">
          <p className="lead-person__name">{data.name || "Unnamed"}</p>
          <a href={`mailto:${data.email}`} className="lead-person__email">
            {data.email}
          </a>
        </div>
      </div>

      <a href={`tel:${data.phone}`} className="lead-phone">
        {data.phone || "—"}
      </a>

      <p className="lead-date">{formattedDate}</p>

      <div className="badge-cell">
        <span className={`status-pill status-${data.status}`}>
          {data.status}
        </span>
      </div>

      <LeadsTableRowButtons data={data} />
    </div>
  );
}

export default LeadsTableRow;
