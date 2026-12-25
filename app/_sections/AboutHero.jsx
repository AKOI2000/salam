"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useMotionPreference } from "@/app/context/MotionContext";

const EASE = [0.22, 1, 0.36, 1];

const HEADLINE_TOKENS = [
  { text: "I’m" },
  { text: "Mohammed" },
  { text: "Abdulsalam—" },
  { text: "a" },
  { text: "Lagos-based" },
  { text: "motion designer", highlight: true },
  { text: "blending" },
  { text: "storytelling," },
  { text: "rhythm," },
  { text: "and" },
  { text: "brand" },
  { text: "weight" },
  { text: "into" },
  { text: "films" },
  { text: "that" },
  { text: "stick." },
];

const DOSSIER = [
  { label: "Based in", value: "Lagos, Nigeria" },
  { label: "Experience", value: "6+ Years" },
  { label: "Specialty", value: "Motion & Direction" },
  {
    label: "Toolkit",
    value: "After Effects, Premiere Pro, Cinema 4D, Photoshop, Illustrator",
  },
];

const PILLARS = [
  {
    num: "01",
    title: "Rhythm over noise",
    desc: "Timing, easing, and negative space carry more emotion than visual clutter ever will.",
  },
  {
    num: "02",
    title: "Story before effects",
    desc: "Every keyframe exists to guide attention, hold tension, or resolve a clear brand idea.",
  },
  {
    num: "03",
    title: "Craft in every frame",
    desc: "From sound-synced cuts to modular motion systems engineered for broadcast and digital.",
  },
];

function ScrubToken({ token, progress, start, end, disabled }) {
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
      className="about-story__word"
      style={disabled ? undefined : { opacity }}
    >
      {token.text}
    </motion.span>
  );
}

export default function AboutHero() {
  const sectionRef = useRef(null);
  const { motionPaused } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.38"],
  });

  const total = HEADLINE_TOKENS.length;

  return (
    <section ref={sectionRef} className="about-story">
      <div className="about-story__inner">
        {/* Left Sticky Sculptural Portrait + Architectural Dossier */}
        <aside className="about-story__rail">
          <div className="about-story__sticky">
            <motion.div
              className="about-story__portrait"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              <div className="about-story__portrait-media">
                <Image
                  src="/Salam.png"
                  alt="Mo Salam — Motion Designer & Visual Director"
                  width={560}
                  height={680}
                  priority
                />
              </div>
              <div className="about-story__portrait-bar">
                <span className="about-story__portrait-name">
                  <i aria-hidden="true" />
                  Mo Salam
                </span>
                <span className="about-story__portrait-role">
                  Visual Director
                </span>
              </div>
            </motion.div>

            <dl className="about-story__dossier">
              {DOSSIER.map((row) => (
                <div key={row.label} className="about-story__dossier-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        {/* Right Editorial Narrative Column */}
        <div className="about-story__content">
          <span className="section-eyebrow">
            <i className="about-story__dot" aria-hidden="true" />
            The Story
          </span>

          <h2 className="about-story__headline">
            {HEADLINE_TOKENS.map((token, idx) => {
              const start = (idx / total) * 0.72;
              const end = Math.min(1, start + 0.26);
              return (
                <span key={`${token.text}-${idx}`}>
                  <ScrubToken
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

          <motion.div
            className="about-story__prose"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p>
              Over the past six years, I&apos;ve partnered with brands and
              agencies including Visa, Coca-Cola, Hennessy, Airtel, GTCO, and
              Lush to turn complex briefs into clear, high-impact motion across
              digital, broadcast, and social campaigns. Working fluently across
              After Effects, Cinema 4D, Premiere Pro, Photoshop, and
              Illustrator, I obsess over timing, pacing, and visual clarity.
            </p>
            <p>
              I didn&apos;t start out chasing motion design—I found it somewhere
              between curiosity and obsession. The moment static frames began to
              move, breathe, and carry emotional weight, everything clicked.
              Inspired by sound, culture, and cinema, I treat every project as a
              chance to craft motion that connects, resonates, and lingers long
              after the final frame.
            </p>
          </motion.div>

          {/* Architectural Craft Pillars */}
          <div className="about-story__pillars">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                className="about-story__pillar"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
              >
                <span className="about-story__pillar-num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
