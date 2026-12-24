"use client";

import Image from "next/image";

const BADGE_LOGOS = new Set(["/gtco.png", "/So&u.png"]);

function TestimonialCard({ testimonial, index, total, isActive, onSelect }) {
  const isBadge = BADGE_LOGOS.has(testimonial.imageUrl);

  return (
    <article
      className={`t-card ${isActive ? "is-active" : ""}`}
      onClick={onSelect}
      data-cursor-label={isActive ? "ACTIVE" : "FOCUS"}
    >
      <div className="t-card__top">
        <div
          className={`t-card__emblem ${isBadge ? "is-badge" : "is-invert"}`}
          aria-hidden="true"
        >
          <Image
            src={testimonial.imageUrl}
            alt={testimonial.company || testimonial.role}
            width={44}
            height={44}
          />
        </div>

        <span className="t-card__index">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="t-card__body">
        <span className="t-card__mark" aria-hidden="true">
          “
        </span>
        <p className="t-card__quote">{testimonial.message}</p>
      </div>

      <div className="t-card__author">
        <div className="t-card__author-info">
          <h6>{testimonial.name}</h6>
          <span>{testimonial.role}</span>
        </div>
        {testimonial.company && (
          <span className="t-card__company">{testimonial.company}</span>
        )}
      </div>
    </article>
  );
}

export default TestimonialCard;
