"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useMotionPreference } from "@/app/context/MotionContext";
import { getOptimizedCloudinaryImage } from "@/app/_lib/cloudinaryMedia";

const EASE = [0.22, 1, 0.36, 1];

export default function CaseStudyHero({ project, indexLabel }) {
  const heroRef = useRef(null);
  const { motionPaused } = useMotionPreference();
  const { coverImage, thumbnail, title, excerpt, metadata } = project;
  const rawHeroImage = coverImage || thumbnail;
  const heroImage = getOptimizedCloudinaryImage(rawHeroImage, { width: 1800 });
  const isCloudinary =
    typeof heroImage === "string" && heroImage.includes("res.cloudinary.com");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <header ref={heroRef} className="cs-hero">
      {/* Full-Bleed Edge-to-Edge Cinema Artwork */}
      {heroImage && (
        <motion.div
          className="cs-hero__backdrop"
          style={motionPaused ? undefined : { scale: mediaScale, y: mediaY }}
        >
          <Image
            src={heroImage}
            alt={`Mo Salam — ${title}`}
            fill
            priority
            sizes="100vw"
            unoptimized={isCloudinary}
          />
        </motion.div>
      )}

      {/* Cinematic Bottom-Weighted Gradient Scrim */}
      <div className="cs-hero__scrim" aria-hidden="true" />

      {/* Bottom-Anchored Editorial Title & Excerpt Overlay */}
      <div className="cs-hero__overlay">
        <motion.div
          className="cs-hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="cs-hero__dot" aria-hidden="true" />
          <span>
            CASE STUDY{indexLabel ? ` · ${indexLabel}` : ""}
            {metadata?.client ? ` · ${metadata.client}` : ""}
          </span>
        </motion.div>

        <div className="cs-hero__bottom-grid">
          <motion.h1
            className="cs-hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
          >
            {title}
          </motion.h1>

          <motion.div
            className="cs-hero__right"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
          >
            {excerpt && <p className="cs-hero__excerpt">{excerpt}</p>}
            <a href="#case-content" className="cs-hero__scroll" data-cursor-grow>
              <span>Scroll to explore</span>
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
