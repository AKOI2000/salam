import Image from "next/image";
import Link from "next/link";
import DashboardProductCardButtons from "./DashboardProductCardButtons";

function DashboardProductCard({ product }) {
  const trimmedExcerpt = product.excerpt?.trim() || "";
  const shortDescription =
    trimmedExcerpt.length > 72
      ? `${trimmedExcerpt.substring(0, 72).trim()}…`
      : trimmedExcerpt || "No description added yet";

  return (
    <div className="products-table-row">
      <Link
        href={`/admin/projects/${product.slug}`}
        className="project-cell"
      >
        <div className="project-cell__thumb">
          {product.thumbnail ? (
            <Image
              alt={product.title}
              src={product.thumbnail}
              width={160}
              height={106}
              unoptimized={
                typeof product.thumbnail === "string" &&
                product.thumbnail.includes("res.cloudinary.com")
              }
            />
          ) : (
            <div className="project-cell__placeholder">
              {product.title?.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <div className="project-cell__meta">
          <span className="title">{product.title}</span>
          <span className="slug">/{product.slug}</span>
        </div>
      </Link>

      <p className="summary">{shortDescription}</p>

      <div className="badge-cell">
        <span className={`status-pill ${product.featured ? "featured" : "muted"}`}>
          {product.featured ? "Featured" : "Standard"}
        </span>
      </div>

      <div className="badge-cell">
        <span className={`status-pill ${product.published ? "published" : "draft"}`}>
          {product.published ? "Published" : "Draft"}
        </span>
      </div>

      <DashboardProductCardButtons product={product} />
    </div>
  );
}

export default DashboardProductCard;
