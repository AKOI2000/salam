"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import TestimonialCard from "../_components/TestimonialCard";
import { useMotionPreference } from "@/app/context/MotionContext";

const testimonials = [
  {
    id: 1,
    imageUrl: "/imatination.png",
    company: "Imatinations",
    name: "Matin",
    role: "Lead & Creative Director",
    message:
      "Mo Salam is an exceptional Motion Designer who is incredibly diligent in his work. He consistently delivers outstanding quality within remarkably short turnaround times. I highly recommend him to anyone looking for quality, reliability, and excellence.",
  },
  {
    id: 2,
    imageUrl: "/hook1.png",
    company: "The Hook",
    name: "Miracle",
    role: "Brand Manager, The Hook Creative Agency",
    message:
      "In my experience at a 360 advertising agency, Salam is at the very top of my list. He has an incredible ability to manage multiple brands under tight deadlines without ever compromising on craft.",
  },
  {
    id: 3,
    imageUrl: "/gtco.png",
    company: "GTCO",
    name: "Asiwaju",
    role: "Sales Executive, GTCO",
    message:
      "He clearly brings to life your ideas regardless of how vague you present them to him. That extra mile he goes to clearly communicate in visuals trumps everything else for me.",
  },
  {
    id: 4,
    imageUrl: "/hook1.png",
    company: "The Hook",
    name: "Ugochukwu",
    role: "Manager, The Hook Creative Agency",
    message:
      "He has a strong instinct for brand storytelling and consistently turns ideas into engaging motion graphics and video. Creative, open to feedback, and always professional.",
  },
  {
    id: 5,
    imageUrl: "/hook1.png",
    company: "The Hook",
    name: "Aisha Adeniyi",
    role: "Digital Lead, The Hook Creative Agency",
    message:
      "As a brilliant motion designer, he brings energy, creativity, and authenticity to every project. I can share ideas straight off the top of my head, and Salam brings them to life beyond expectations.",
  },
  {
    id: 6,
    imageUrl: "/So&u.png",
    company: "So&U",
    name: "Inomakora",
    role: "Art Director, So&U",
    message:
      "I really enjoyed working with Salam. He’s a creative person who loves and understands his craft. I look forward to working with you again man!",
  },
];

function Testimonial() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const { motionPaused } = useMotionPreference();

  const total = testimonials.length;
  const progress = ((activeIndex + 1) / total) * 100;

  function goToIndex(nextIdx) {
    const wrapped = (nextIdx + total) % total;
    setActiveIndex(wrapped);

    const track = trackRef.current;
    const card = track?.children?.[wrapped];
    if (track && card) {
      const targetLeft =
        card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: motionPaused ? "auto" : "smooth",
      });
    }
  }

  return (
    <section className="home-section home-testimonials">
      <div className="testimonials-stage">
        <div className="testimonials-stage__header">
          <span className="section-eyebrow">
            <i className="testimonials-stage__dot" aria-hidden="true" />
            Client Perspectives
          </span>
        </div>

        {/* Giant Monumental Depth Backdrop Word with Subtle Slide-Synced Parallax */}
        <motion.h2
          className="testimonials-backdrop"
          aria-label="Testimonials"
          animate={
            motionPaused
              ? undefined
              : { x: (activeIndex - 2.5) * -18 }
          }
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
        >
          Testimonials
        </motion.h2>

        {/* Spotlight Depth Carousel Track */}
        <div ref={trackRef} className="testimonials-track">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={idx}
              total={total}
              isActive={idx === activeIndex}
              onSelect={() => goToIndex(idx)}
            />
          ))}
        </div>

        {/* Studio Transport Bar: Counter + Scrubber + Magnetic Controls */}
        <div className="testimonials-controls">
          <div className="testimonials-counter" aria-live="polite">
            <span className="testimonials-counter__curr">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="testimonials-counter__sep">/</span>
            <span className="testimonials-counter__total">
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="testimonials-progress" aria-hidden="true">
            <motion.div
              className="testimonials-progress__fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="testimonials-nav">
            <button
              type="button"
              className="testimonials-nav__btn"
              onClick={() => goToIndex(activeIndex - 1)}
              aria-label="Previous testimonial"
              data-cursor-grow
            >
              <IoArrowBack />
            </button>
            <button
              type="button"
              className="testimonials-nav__btn"
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Next testimonial"
              data-cursor-grow
            >
              <IoArrowForward />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
