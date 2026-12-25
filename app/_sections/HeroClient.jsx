"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { motion, useScroll, useTransform } from "motion/react";
import { IoPlay, IoClose } from "react-icons/io5";
import LiveClock from "../_components/LiveClock";
import { useMotionPreference } from "@/app/context/MotionContext";
import { useInViewVideo } from "@/app/_hooks/useInViewVideo";
import {
  getOptimizedCloudinaryVideo,
  getCloudinaryVideoPoster,
  getOptimizedCloudinaryImage,
} from "@/app/_lib/cloudinaryMedia";

const EASE = [0.22, 1, 0.36, 1];

const RULER_TICKS = Array.from({ length: 49 }, (_, i) => i);

export default function HeroClient({ featuredProject }) {
  const [reelOpen, setReelOpen] = useState(false);
  const sectionRef = useRef(null);
  const inlineVideoRef = useRef(null);
  const drawerVideoRef = useRef(null);
  const { motionPaused } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Kinetic opposing horizontal drift as the user scrolls past the Hero
  const row1X = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);
  const row2X = useTransform(scrollYProgress, [0, 1], ["0%", "4%"]);

  useInViewVideo(inlineVideoRef, {
    enabled: Boolean(featuredProject?.previewVideoUrl),
    paused: motionPaused,
  });

  useEffect(() => {
    const drawerVid = drawerVideoRef.current;
    if (!drawerVid) return;
    if (reelOpen && !motionPaused) {
      drawerVid.play().catch(() => {});
    } else {
      drawerVid.pause();
    }
  }, [reelOpen, motionPaused]);

  const rawMedia = featuredProject?.thumbnail || featuredProject?.coverImage;
  const inlineMedia = getOptimizedCloudinaryImage(rawMedia, { width: 1200 });
  const capsuleVideoSrc = getOptimizedCloudinaryVideo(
    featuredProject?.previewVideoUrl,
    { tier: "capsule" }
  );
  const drawerVideoSrc = getOptimizedCloudinaryVideo(
    featuredProject?.previewVideoUrl,
    { tier: "showcase" }
  );
  const videoPoster =
    inlineMedia ||
    getCloudinaryVideoPoster(featuredProject?.previewVideoUrl, { width: 960 });

  return (
    <section ref={sectionRef} className="home-hero">
      {/* Subtle volumetric Studio Green stage spotlight */}
      <div className="home-hero__ambient" aria-hidden="true" />

      <div className="home-hero__inner">
        {/* Top Studio Telemetry Row */}
        <motion.div
          className="home-hero__hud"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div className="home-hero__hud-left">
            <span className="home-hero__dot" aria-hidden="true" />
            <span>Available for select commissions</span>
          </div>

          <div className="home-hero__hud-right">
            <LiveClock />
            <span className="home-hero__sep" aria-hidden="true">
              /
            </span>
            <span>24 FPS · MOTION &amp; DIRECTION</span>
          </div>
        </motion.div>

        {/* Monumental Kinetic Display Stage with Live Inline Showreel Portal */}
        <div className="home-hero__stage">
          <h1 className="home-hero__headline" aria-label="Motion Design That Moves Brands">
            <motion.span
              className="home-hero__row home-hero__row--1"
              style={motionPaused ? undefined : { x: row1X }}
            >
              <span className="home-hero__word-mask">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.05, ease: EASE }}
                >
                  MOTION
                </motion.span>
              </span>

              {/* Live Auto-Playing Inline Showreel Capsule inside Headline */}
              {featuredProject && (
                <motion.button
                  type="button"
                  onClick={() => setReelOpen((prev) => !prev)}
                  className="home-hero__portal"
                  aria-label={`Play ${featuredProject.title} reel`}
                  data-cursor-label="PLAY REEL ▶"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.16, ease: EASE }}
                >
                  {featuredProject.previewVideoUrl ? (
                    <video
                      ref={inlineVideoRef}
                      src={capsuleVideoSrc}
                      poster={videoPoster || undefined}
                      autoPlay={!motionPaused}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : inlineMedia ? (
                    <Image
                      src={inlineMedia}
                      alt={featuredProject.title}
                      width={360}
                      height={180}
                      unoptimized={
                        typeof inlineMedia === "string" &&
                        inlineMedia.includes("res.cloudinary.com")
                      }
                    />
                  ) : null}
                  <span className="home-hero__portal-tag">
                    <IoPlay />
                    <span>REEL</span>
                  </span>
                </motion.button>
              )}

              <span className="home-hero__word-mask">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
                >
                  DESIGN
                </motion.span>
              </span>
            </motion.span>

            <motion.span
              className="home-hero__row home-hero__row--2"
              style={motionPaused ? undefined : { x: row2X }}
            >
              <span className="home-hero__word-mask">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
                >
                  THAT
                </motion.span>
              </span>

              <span className="home-hero__word-mask home-hero__word-mask--accent">
                <motion.span
                  className="home-hero__accent-word"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.24, ease: EASE }}
                >
                  MOVES
                  <svg
                    className="home-hero__bezier"
                    viewBox="0 0 260 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M12 9 C 72 9, 98 2, 130 9 C 162 16, 188 9, 248 9"
                      stroke="#7CF01E"
                      strokeWidth="1.6"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
                    />
                    <rect
                      x="6"
                      y="5"
                      width="7"
                      height="7"
                      transform="rotate(45 9.5 8.5)"
                      fill="#09090B"
                      stroke="#7CF01E"
                      strokeWidth="1.4"
                    />
                    <circle cx="130" cy="9" r="3.5" fill="#7CF01E" />
                    <rect
                      x="246"
                      y="5"
                      width="7"
                      height="7"
                      transform="rotate(45 249.5 8.5)"
                      fill="#09090B"
                      stroke="#7CF01E"
                      strokeWidth="1.4"
                    />
                  </svg>
                </motion.span>
              </span>

              <span className="home-hero__word-mask">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
                >
                  BRANDS.
                </motion.span>
              </span>
            </motion.span>
          </h1>
        </div>

        {/* Bottom Choreography Action Rail */}
        <motion.div
          className="home-hero__bottom"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
        >
          <p className="home-hero__lead">
            I direct <strong>brand films</strong>,{" "}
            <strong>kinetic identities</strong>, and{" "}
            <strong>launch visuals</strong> for Visa, Airtel, Lush, and
            ambitious teams worldwide.
          </p>

          <div className="home-hero__cta-cluster">
            {featuredProject && (
              <button
                type="button"
                onClick={() => setReelOpen((prev) => !prev)}
                className={`reel-pill ${reelOpen ? "is-open" : ""}`}
                aria-expanded={reelOpen}
                data-cursor-grow
              >
                <span className="reel-pill__glow" aria-hidden="true" />
                <span className="reel-pill__ring" aria-hidden="true" />
                <span className="reel-pill__inner">
                  <span className="reel-pill__icon">
                    {reelOpen ? <IoClose /> : <IoPlay />}
                  </span>
                  <span className="reel-pill__label">
                    {reelOpen ? "Close featured reel" : "Watch featured reel"}
                  </span>
                  <span className="reel-pill__meta">
                    {featuredProject.title}
                  </span>
                </span>
              </button>
            )}
          </div>

          <a
            href="#selected-works"
            className="home-hero__scroll-cue"
            data-cursor-grow
          >
            <span className="home-hero__scroll-track" aria-hidden="true">
              <span className="home-hero__scroll-dot" />
            </span>
            <span>Scroll to explore</span>
          </a>
        </motion.div>

        {/* Smooth Expandable Inline Natural-Ratio Reel Theater */}
        {featuredProject && (
          <div className={`reel-drawer ${reelOpen ? "is-open" : ""}`}>
            <div className="reel-drawer__clip">
              <div className="reel-drawer__card">
                <div className="reel-drawer__media">
                  {featuredProject.previewVideoUrl ? (
                    <video
                      ref={drawerVideoRef}
                      src={drawerVideoSrc}
                      poster={videoPoster || undefined}
                      controls
                      muted
                      loop
                      playsInline
                      preload="none"
                    />
                  ) : inlineMedia ? (
                    <Image
                      src={inlineMedia}
                      alt={featuredProject.title}
                      width={1200}
                      height={675}
                      unoptimized={
                        typeof inlineMedia === "string" &&
                        inlineMedia.includes("res.cloudinary.com")
                      }
                    />
                  ) : null}
                </div>

                <div className="reel-drawer__bar">
                  <div className="reel-drawer__info">
                    <span className="reel-drawer__dot" aria-hidden="true" />
                    <span>{featuredProject.title}</span>
                  </div>
                  <Link
                    href={`/portfolio/${featuredProject.slug}`}
                    className="reel-drawer__case-link"
                    data-cursor-grow
                  >
                    Read case study <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Architectural 24-FPS Timeline Ruler Pattern along Hero Floor */}
      <div className="home-hero__ruler" aria-hidden="true">
        <div className="home-hero__ruler-inner">
          {RULER_TICKS.map((tick) => {
            const isMajor = tick % 12 === 0;
            const isMid = tick % 6 === 0 && !isMajor;
            const isAccent = tick === 12 || tick === 36;
            return (
              <span
                key={tick}
                className={`home-hero__tick ${
                  isMajor ? "is-major" : isMid ? "is-mid" : ""
                } ${isAccent ? "is-accent" : ""}`}
              >
                {isMajor && (
                  <em className="home-hero__tick-num">
                    {String(tick / 2).padStart(2, "0")}F
                  </em>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
