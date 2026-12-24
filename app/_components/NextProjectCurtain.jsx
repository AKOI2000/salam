"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { motion, useScroll, useTransform } from "motion/react";
import { useMotionPreference } from "@/app/context/MotionContext";

export default function NextProjectCurtain({
  project,
  nextIndexLabel,
  totalLabel,
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const { motionPaused } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (motionPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [motionPaused]);

  if (!project) return null;

  const mediaImg = project.coverImage || project.thumbnail;
  const isCloudinary =
    typeof mediaImg === "string" && mediaImg.includes("res.cloudinary.com");
  const role = project.metadata?.role || "Motion Design";

  return (
    <section
      ref={sectionRef}
      className="cs-next-curtain"
      aria-label={`Next project: ${project.title}`}
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="cs-next-curtain__link"
        data-cursor-label="WATCH NEXT ↗"
      >
        {/* Full-Bleed Live Video or High-Res Cover Curtain */}
        <motion.div
          className="cs-next-curtain__media"
          style={motionPaused ? undefined : { scale: mediaScale }}
        >
          {project.previewVideoUrl ? (
            <video
              ref={videoRef}
              src={project.previewVideoUrl}
              poster={mediaImg || undefined}
              autoPlay={!motionPaused}
              muted
              loop
              playsInline
            />
          ) : mediaImg ? (
            <Image
              src={mediaImg}
              alt={project.title}
              fill
              sizes="100vw"
              unoptimized={isCloudinary}
            />
          ) : null}
        </motion.div>

        <div className="cs-next-curtain__scrim" aria-hidden="true" />

        {/* Monumental Centered / Architectural Curtain Overlay */}
        <div className="cs-next-curtain__content">
          <div className="cs-next-curtain__top">
            <span className="cs-next-curtain__eyebrow">
              <i aria-hidden="true" />
              Next Case Study
            </span>
            {nextIndexLabel && totalLabel && (
              <span className="cs-next-curtain__count">
                {nextIndexLabel} / {totalLabel}
              </span>
            )}
          </div>

          <div className="cs-next-curtain__center">
            <h2 className="cs-next-curtain__title">
              <span className="cs-next-curtain__title-base">
                {project.title}
              </span>
            </h2>
            {project.excerpt && (
              <p className="cs-next-curtain__excerpt">{project.excerpt}</p>
            )}
          </div>

          <div className="cs-next-curtain__bottom">
            <span className="cs-next-curtain__role">{role}</span>
            <span className="cs-next-curtain__pill">
              <span>Watch Case Study</span>
              <span className="cs-next-curtain__arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
