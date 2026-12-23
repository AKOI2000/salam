"use client";

import { useMemo, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import LeadsTableRow from "./LeadsTableRow";

const LEAD_FILTERS = [
  { id: "all", label: "All leads" },
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "converted", label: "Converted" },
];

function LeadsTable({ leads = [] }) {
  const [activeStatus, setActiveStatus] = useState("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      all: leads.length,
      new: leads.filter((l) => l.status === "new").length,
      contacted: leads.filter((l) => l.status === "contacted").length,
      converted: leads.filter((l) => l.status === "converted").length,
    }),
    [leads]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (activeStatus !== "all" && lead.status !== activeStatus) return false;
      if (!q) return true;
      return (
        lead.name?.toLowerCase().includes(q) ||
        lead.email?.toLowerCase().includes(q) ||
        lead.phone?.toLowerCase().includes(q) ||
        lead.message?.toLowerCase().includes(q)
      );
    });
  }, [leads, activeStatus, query]);

  return (
    <div className="dashboard-table-card">
      <div className="dashboard-toolbar">
        <div className="filter-pills" role="tablist" aria-label="Filter leads">
          {LEAD_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeStatus === f.id}
              className={`filter-pill ${activeStatus === f.id ? "active" : ""}`}
              onClick={() => setActiveStatus(f.id)}
            >
              <span>{f.label}</span>
              <span className="filter-pill__count">{counts[f.id]}</span>
            </button>
          ))}
        </div>

        <div className="dashboard-search">
          <IoSearchOutline className="dashboard-search__icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads..."
            aria-label="Search leads"
          />
        </div>
      </div>

      <div className="table-wrapper">
        <div className="leads-table">
          <div className="leads-table-header">
            <p className="align-left">Contact</p>
            <p className="align-left">Phone</p>
            <p>Received</p>
            <p>Status</p>
            <p className="align-right">Actions</p>
          </div>

          {filtered.length === 0 ? (
            <div className="table-empty">No leads match this filter yet.</div>
          ) : (
            filtered.map((row) => <LeadsTableRow key={row.id} data={row} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default LeadsTable;
