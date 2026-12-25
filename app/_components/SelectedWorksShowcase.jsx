"use client";

import { useRef } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { motion, useScroll, useTransform } from "motion/react";
import HoverVideoCard from "./HoverVideoCard";
import { useMotionPreference } from "@/app/context/MotionContext";
import { useInViewVideo } from "@/app/_hooks/useInViewVideo";
import {
  getOptimizedCloudinaryImage,
  getOptimizedCloudinaryVideo,
  getCloudinaryVideoPoster,
} from "@/app/_lib/cloudinaryMedia";
import { formatTimeline } from "@/app/_lib/formatTimeline";

const EASE = [0.22, 1, 0.36, 1];

function LeadCinemaFeature({ project }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const { motionPaused } = useMotionPreference();
  const rawImage = project.coverImage || project.thumbnail;
  const stageImage = getOptimizedCloudinaryImage(rawImage, { width: 1600 });
  const stageVideo = getOptimizedCloudinaryVideo(project.previewVideoUrl, {
    tier: "preview",
  });
  const stagePoster =
    getOptimizedCloudinaryImage(project.thumbnail, { width: 1400 }) ||
    getCloudinaryVideoPoster(project.previewVideoUrl, { width: 1200 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  useInViewVideo(videoRef, {
    enabled: Boolean(stageVideo),
    paused: motionPaused,
  });

  const metaItems = [
    { label: "Client", value: project.metadata?.client },
    { label: "Role", value: project.metadata?.role || "Motion Designer" },
    { label: "Timeline", value: formatTimeline(project.metadata?.timeline) },
  ].filter((item) => Boolean(item.value));

  return (
    <article ref={stageRef} className="cinema-lead">
      <motion.div
        className="cinema-lead__stage-wrap"
        style={motionPaused ? undefined : { scale: stageScale }}
      >
        <Link
          href={`/portfolio/${project.slug}`}
          className="cinema-lead__stage"
          data-cursor-label="WATCH CASE ↗"
          aria-label={`View featured case study ${project.title}`}
        >
          <div className="cinema-lead__hud-top">
            <span className="cinema-lead__badge">
              <span
                className={`cinema-lead__dot ${motionPaused ? "is-paused" : ""}`}
                aria-hidden="true"
              />
              <span>01 / FEATURED FILM</span>
            </span>
            <span className="cinema-lead__badge cinema-lead__badge--muted">
              {motionPaused ? "PAUSED" : "PLAYING PREVIEW"}
            </span>
          </div>

          {stageVideo ? (
            <video
              ref={videoRef}
              src={stageVideo}
              poster={stagePoster || undefined}
              autoPlay={!motionPaused}
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : stageImage ? (
            <Image
              src={stageImage}
              alt={project.title}
              width={1600}
              height={900}
              priority
              unoptimized={
                typeof stageImage === "string" &&
                stageImage.includes("res.cloudinary.com")
              }
            />
          ) : null}
        </Link>
      </motion.div>

      <div className="cinema-lead__foot">
        <div className="cinema-lead__title-col">
          <Link
            href={`/portfolio/${project.slug}`}
            className="cinema-lead__title-link"
            data-cursor-grow
          >
            <h3>{project.title}</h3>
            <span className="cinema-lead__arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          {project.excerpt && (
            <p className="cinema-lead__excerpt">{project.excerpt}</p>
          )}
        </div>

        <div className="cinema-lead__meta-col">
          {metaItems.map((item) => (
            <div key={item.label} className="cinema-lead__meta-cell">
              <span className="cinema-lead__meta-label">{item.label}</span>
              <span className="cinema-lead__meta-val">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function EditorialWorkTile({ project, index, variant }) {
  const tileRef = useRef(null);
  const { motionPaused } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ["start end", "end start"],
  });

  // Subtle opposing parallax drift for the staggered narrow editorial columns
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    variant === "narrow" ? [28, -28] : [-12, 12]
  );

  const numLabel = String(index + 2).padStart(2, "0");
  const roleTag = project.metadata?.role || "Motion Design";

  return (
    <motion.article
      ref={tileRef}
      className={`work-editorial work-editorial--${variant}`}
      style={motionPaused ? undefined : { y: parallaxY }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <Link
        prefetch={true}
        href={`/portfolio/${project.slug}`}
        className="work-editorial__link"
        data-cursor-label="VIEW CASE ↗"
      >
        <div className="work-editorial__frame">
          <div className="work-editorial__tags" aria-hidden="true">
            <span className="work-editorial__num">{numLabel}</span>
            {project.previewVideoUrl && (
              <span className="work-editorial__live">
                <i />
                PREVIEW
              </span>
            )}
          </div>

          <HoverVideoCard
            thumbnail={project.thumbnail}
            video={project.previewVideoUrl}
            alt={project.title}
            title={project.title}
            excerpt={project.excerpt}
          />
        </div>

        <div className="work-editorial__info">
          <div className="work-editorial__head">
            <h4>
              <span>{project.title}</span>
              <span className="work-editorial__arrow" aria-hidden="true">
                →
              </span>
            </h4>
            <span className="work-editorial__role">{roleTag}</span>
          </div>

          {project.excerpt && (
            <p className="work-editorial__desc">{project.excerpt}</p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export default function SelectedWorksShowcase({ projects = [] }) {
  if (!projects.length) return null;

  const [leadProject, ...restProjects] = projects;

  return (
    <div className="works-showcase">
      {/* Architectural Display Header */}
      <div className="works-header">
        <div className="works-header__left">
          <span className="section-eyebrow">
            <i className="works-header__dot" aria-hidden="true" />
            Portfolio
          </span>
          <h2 className="works-header__title">
            Selected Works
            <sup>({String(projects.length).padStart(2, "0")})</sup>
          </h2>
        </div>

        <Link
          href="/portfolio"
          className="works-header__all"
          data-cursor-grow
        >
          <span>Full archive</span>
          <span className="works-header__all-arrow">↗</span>
        </Link>
      </div>

      {leadProject && <LeadCinemaFeature project={leadProject} />}

      {restProjects.length > 0 && (
        <div className="works-masonry">
          {restProjects.map((project, idx) => {
            // Alternating 7/5 and 5/7 asymmetric editorial rhythm
            const isWide = idx % 4 === 0 || idx % 4 === 3;
            return (
              <EditorialWorkTile
                key={project.id}
                project={project}
                index={idx}
                variant={isWide ? "wide" : "narrow"}
              />
            );
          })}
        </div>
      )}

      {/* Magnetic Full-Width Archive Strip */}
      <Link
        href="/portfolio"
        className="works-archive-bar"
        data-cursor-label="EXPLORE ALL ↗"
      >
        <span className="works-archive-bar__label">
          Explore the complete motion archive
        </span>
        <span className="works-archive-bar__cta">
          <span>All projects</span>
          <span className="works-archive-bar__arrow">↗</span>
        </span>
      </Link>
    </div>
  );
}
