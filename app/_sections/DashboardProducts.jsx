"use client";

import { useMemo, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import DashboardProductCard from "./DashboardProductCard";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Drafts" },
  { id: "featured", label: "Featured" },
];

function DashboardProducts({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      all: projects.length,
      published: projects.filter((p) => p.published).length,
      draft: projects.filter((p) => !p.published).length,
      featured: projects.filter((p) => p.featured).length,
    }),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeFilter === "published" && !p.published) return false;
      if (activeFilter === "draft" && p.published) return false;
      if (activeFilter === "featured" && !p.featured) return false;
      if (!q) return true;
      return (
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q)
      );
    });
  }, [projects, activeFilter, query]);

  return (
    <div className="dashboard-table-card">
      <div className="dashboard-toolbar">
        <div className="filter-pills" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`filter-pill ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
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
            placeholder="Search projects..."
            aria-label="Search projects"
          />
        </div>
      </div>

      <div className="table-wrapper">
        <div className="products-table">
          <div className="products-table-header">
            <p className="align-left">Project</p>
            <p className="align-left">Summary</p>
            <p>Homepage</p>
            <p>Status</p>
            <p className="align-right">Actions</p>
          </div>

          {filtered.length === 0 ? (
            <div className="table-empty">
              No projects match this filter yet.
            </div>
          ) : (
            filtered.map((product) => (
              <DashboardProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardProducts;
