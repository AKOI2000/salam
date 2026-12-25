"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { motion, AnimatePresence } from "motion/react";
import { useMotionPreference } from "@/app/context/MotionContext";
import { useInViewVideo } from "@/app/_hooks/useInViewVideo";
import {
  getOptimizedCloudinaryImage,
  getOptimizedCloudinaryVideo,
  getCloudinaryVideoPoster,
} from "@/app/_lib/cloudinaryMedia";
import { formatTimeline } from "@/app/_lib/formatTimeline";

const EASE = [0.22, 1, 0.36, 1];

function BentoTile({ project, index, slotClass }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const { motionPaused } = useMotionPreference();

  const isLead = index === 0;
  const rawImg = project.thumbnail || project.coverImage;
  const imgSrc = getOptimizedCloudinaryImage(rawImg, {
    width: isLead ? 1400 : 1000,
  });
  const videoSrc = getOptimizedCloudinaryVideo(project.previewVideoUrl, {
    tier: "preview",
  });
  const videoPoster =
    imgSrc || getCloudinaryVideoPoster(project.previewVideoUrl, { width: 1000 });
  const isCloudinary =
    typeof imgSrc === "string" && imgSrc.includes("res.cloudinary.com");

  useInViewVideo(videoRef, {
    enabled: isLead && Boolean(videoSrc),
    paused: motionPaused,
  });

  const handleEnter = async () => {
    setHovered(true);
    if (!project.previewVideoUrl || !videoRef.current || motionPaused) return;
    try {
      await videoRef.current.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        // Ignore transient playback rejection
      }
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (!isLead && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const showVideo =
    Boolean(project.previewVideoUrl) &&
    !motionPaused &&
    (isLead || (hovered && videoReady));

  const num = String(index + 1).padStart(2, "0");
  const role = project.metadata?.role || "Motion Design";
  const client = project.metadata?.client;

  return (
    <motion.article
      className={`bento-tile ${slotClass}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.35), ease: EASE }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        prefetch={true}
        href={`/portfolio/${project.slug}`}
        className="bento-tile__link"
        data-cursor-label="VIEW CASE ↗"
        aria-label={`View case study for ${project.title}`}
      >
        <div className="bento-tile__media">
          {imgSrc && (
            <Image
              src={imgSrc}
              alt={project.title}
              width={1400}
              height={900}
              priority={index < 3}
              unoptimized={isCloudinary}
              className={`bento-tile__img ${showVideo ? "is-hidden" : ""}`}
            />
          )}

          {videoSrc && (
            <video
              ref={videoRef}
              src={videoSrc}
              poster={videoPoster || undefined}
              autoPlay={isLead && !motionPaused}
              muted
              loop
              playsInline
              preload={isLead ? "metadata" : "none"}
              onCanPlay={() => setVideoReady(true)}
              className={`bento-tile__video ${showVideo ? "is-visible" : ""}`}
            />
          )}

          {/* Top Floating Minimal HUD */}
          <div className="bento-tile__top" aria-hidden="true">
            <span className="bento-tile__num">{num}</span>
            {project.previewVideoUrl && (
              <span
                className={`bento-tile__live ${
                  (isLead || hovered) && !motionPaused ? "is-on" : ""
                }`}
              >
                <i />
                {isLead ? "FEATURED" : "PREVIEW"}
              </span>
            )}
          </div>

          {/* Hover-Reveal Frosted Caption Pill */}
          <div className={`bento-tile__caption ${isLead ? "is-lead" : ""}`}>
            <div className="bento-tile__caption-text">
              <h3>{project.title}</h3>
              <p>
                {client ? `${client} · ` : ""}
                {role}
              </p>
            </div>
            <span className="bento-tile__caption-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function PortfolioWall({ projects = [] }) {
  const [viewMode, setViewMode] = useState("wall");
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const previewProject = hoveredIdx !== null ? projects[hoveredIdx] : null;
  const previewThumb =
    previewProject?.thumbnail || previewProject?.coverImage || null;

  return (
    <div className="works-page">
      {/* Compact Architectural Header */}
      <header className="works-bar">
        <div className="works-bar__left">
          <span className="section-eyebrow">
            <i className="works-bar__dot" aria-hidden="true" />
            Motion Archive
          </span>
          <h1 className="works-bar__title">
            Work
            <sup>({String(projects.length).padStart(2, "0")})</sup>
          </h1>
        </div>

        <div className="works-bar__right">
          <span className="works-bar__hint">
            Hover any tile to preview motion
          </span>

          <div
            className="works-bar__toggle"
            role="tablist"
            aria-label="Portfolio layout view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "wall"}
              className={viewMode === "wall" ? "is-active" : ""}
              onClick={() => setViewMode("wall")}
              data-cursor-grow
            >
              Wall
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "index"}
              className={viewMode === "index" ? "is-active" : ""}
              onClick={() => setViewMode("index")}
              data-cursor-grow
            >
              Index
            </button>
          </div>
        </div>
      </header>

      {/* Wall View — Tight Minimal-Padding 12-Col Bento Contact Sheet */}
      {viewMode === "wall" ? (
        <section className="bento-wall" aria-label="Selected portfolio works">
          {projects.map((project, index) => {
            const slot = index % 5;
            const slotClass =
              slot === 0
                ? "bento-tile--lead"
                : slot === 1 || slot === 2
                  ? "bento-tile--side"
                  : "bento-tile--half";

            return (
              <BentoTile
                key={project.id}
                project={project}
                index={index}
                slotClass={slotClass}
              />
            );
          })}
        </section>
      ) : (
        /* Index View — Editorial Film Ledger with Live Preview Window */
        <section className="works-index" aria-label="Portfolio index">
          <div className="works-index__list">
            <div className="works-index__head" aria-hidden="true">
              <span>No.</span>
              <span>Project</span>
              <span>Client</span>
              <span>Role</span>
              <span>Timeline</span>
              <span />
            </div>

            {projects.map((project, idx) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="works-index__row"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                data-cursor-label="OPEN ↗"
              >
                <span className="works-index__num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="works-index__title">{project.title}</span>
                <span className="works-index__meta">
                  {project.metadata?.client || "—"}
                </span>
                <span className="works-index__meta">
                  {project.metadata?.role || "Motion Designer"}
                </span>
                <span className="works-index__meta">
                  {formatTimeline(project.metadata?.timeline, { fallback: "—" })}
                </span>
                <span className="works-index__arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <AnimatePresence>
            {previewProject && previewThumb && (
              <motion.div
                key={previewProject.id}
                className="works-index__preview"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE }}
                aria-hidden="true"
              >
                <Image
                  src={previewThumb}
                  alt={previewProject.title}
                  width={480}
                  height={300}
                  unoptimized={
                    typeof previewThumb === "string" &&
                    previewThumb.includes("res.cloudinary.com")
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      )}
    </div>
  );
}
