"use client";

import { useRef } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { motion, useScroll, useTransform } from "motion/react";
import BrandMarquee from "@/app/_components/BrandMarquee";
import { useMotionPreference } from "@/app/context/MotionContext";

const STATEMENT_TOKENS = [
  { text: "I’m" },
  { text: "a" },
  { text: "curious" },
  { text: "motion designer", highlight: true },
  { text: "based" },
  { text: "in" },
  { text: "Lagos." },
  { text: "I" },
  { text: "use" },
  { text: "design" },
  { text: "thinking" },
  { text: "to" },
  { text: "link" },
  { text: "ideas," },
  { text: "art" },
  { text: "to" },
  { text: "speak" },
  { text: "to" },
  { text: "the" },
  { text: "eyes," },
  { text: "and" },
  { text: "strategy" },
  { text: "to" },
  { text: "engage" },
  { text: "the" },
  { text: "mind." },
];

const STATS = [
  { value: "6+", label: "Years in Motion" },
  { value: "40+", label: "Brand Films" },
  { value: "15+", label: "Global Brands" },
];

function ScrubWord({ token, progress, start, end, disabled }) {
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (token.highlight) {
    return (
      <motion.span
        className="green-highlight"
        style={disabled ? undefined : { opacity }}
      >
        {token.text}
      </motion.span>
    );
  }

  return (
    <motion.span
      className="home-about__word"
      style={disabled ? undefined : { opacity }}
    >
      {token.text}
    </motion.span>
  );
}

function AboutSection() {
  const sectionRef = useRef(null);
  const { motionPaused } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.88", "center 0.38"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [24, -18]);
  const total = STATEMENT_TOKENS.length;

  return (
    <section ref={sectionRef} className="home-section home-about">
      <div className="section-bar">
        <span className="section-bar__title">About the director</span>
        <span className="section-bar__meta">Lagos, Nigeria · Worldwide</span>
      </div>

      <div className="home-about__inner">
        <h2 className="home-about__statement">
          {STATEMENT_TOKENS.map((token, idx) => {
            const start = (idx / total) * 0.72;
            const end = Math.min(1, start + 0.24);
            return (
              <span key={`${token.text}-${idx}`} className="home-about__token">
                <ScrubWord
                  token={token}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                  disabled={motionPaused}
                />{" "}
              </span>
            );
          })}
        </h2>

        <div className="home-about__grid">
          {/* Sculptural Monochrome Portrait + Metrics */}
          <motion.div
            className="home-about__portrait-col"
            style={motionPaused ? undefined : { y: portraitY }}
          >
            <div className="home-about__portrait-card">
              <div className="home-about__portrait-media">
                <Image
                  src="/Salam.png"
                  alt="Mo Salam — Motion Designer & Visual Director"
                  width={420}
                  height={480}
                />
              </div>
              <div className="home-about__portrait-caption">
                <span>Mo Salam</span>
                <span>Visual Director</span>
              </div>
            </div>
          </motion.div>

          {/* Narrative Bio + Metrics + CTA */}
          <div className="home-about__bio-col">
            <p className="home-about__bio">
              Driven by a deep desire to solve problems and create meaningful
              connections. Every frame is choreographed with intention—balancing
              rhythm, pacing, and narrative weight so brands don&apos;t just get
              seen, they get remembered.
            </p>

            <p className="home-about__bio home-about__bio--secondary">
              Away from the timeline, you’ll find me exploring new creative
              challenges, playing football, FIFA, chess with friends, watching
              great cinema, and enjoying good food.
            </p>

            <div className="home-about__stats">
              {STATS.map((stat) => (
                <div key={stat.label} className="home-about__stat">
                  <span className="home-about__stat-val">{stat.value}</span>
                  <span className="home-about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="editorial-link" data-cursor-grow>
              <span>More about me</span>
              <span className="editorial-link__arrow">→</span>
            </Link>
          </div>
        </div>
      </div>

      <BrandMarquee />
    </section>
  );
}

export default AboutSection;
