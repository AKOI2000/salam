"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

const SERVICES = [
  {
    num: "01",
    title: "MOTION DESIGN",
    footnote: "End-to-end commercial motion from concept to final render",
    paragraphs: [
      "I craft 60-second product explainers, pan-African social campaigns, and kinetic typography built to hold attention from frame one.",
      "Every cut, easing curve, and sound hit is timed so your message lands cleanly across broadcast, web, and vertical social feeds.",
    ],
    deliverables: [
      "Brand Films",
      "60s Explainers",
      "Kinetic Typography",
      "Social Launch Cutdowns",
    ],
  },
  {
    num: "02",
    title: "BRAND ANIMATION",
    footnote: "Living identity systems engineered to scale",
    paragraphs: [
      "I translate static brand identities into cohesive motion languages—bespoke logo stings, transition rules, and modular broadcast packages.",
      "Delivered with reusable motion guidelines and templates so your marketing team can ship consistently at speed.",
    ],
    deliverables: [
      "Logo Stings",
      "Motion Guidelines",
      "Broadcast Toolkits",
      "UI Micro-Motion",
    ],
  },
  {
    num: "03",
    title: "3D & VISUAL SYSTEMS",
    footnote: "Tactile depth, lighting & commercial CGI",
    paragraphs: [
      "Sculptural 3D product reveals, stylized loops, and campaign visuals engineered to give launches unmistakable screen presence.",
      "Combining industrial lighting and bold art direction so products feel tangible before they ever hit shelves.",
    ],
    deliverables: [
      "3D Product Reveals",
      "Title Sequences",
      "Stylized Loops",
      "Campaign Visuals",
    ],
  },
  {
    num: "04",
    title: "CREATIVE DIRECTION",
    footnote: "Concept, styleframes & edit supervision",
    paragraphs: [
      "I partner directly with agencies, marketing leads, and founders from rough brief to final master delivery.",
      "Covering narrative treatment, storyboards, styleframes, edit supervision, and multi-ratio rollout across 16:9, 4:5, and 9:16 formats.",
    ],
    deliverables: [
      "Storyboards",
      "Styleframes",
      "Edit Direction",
      "Multi-Format Rollout",
    ],
  },
];

export default function ServicesList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="services-accordion">
      {SERVICES.map((service, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={service.num}
            className={`service-row ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="service-row__trigger"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              data-cursor-grow
            >
              <span className="service-row__num">{service.num}</span>
              <span className="service-row__title">{service.title}</span>
              <span className="service-row__arrow" aria-hidden="true">
                {isOpen ? "↗" : "↘"}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="service-row__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: EASE }}
                >
                  <div className="service-row__body">
                    <div className="service-row__foot-col">
                      <p className="service-row__footnote">
                        {service.footnote}
                      </p>
                    </div>

                    <div className="service-row__cta-col">
                      <div className="service-row__chips">
                        {service.deliverables.map((item) => (
                          <span key={item} className="service-row__chip">
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="service-row__bracket-wrap">
                        <a
                          href="#contact-footer"
                          className="service-row__cta"
                          data-cursor-grow
                        >
                          LEAVE A REQUEST ↗
                        </a>
                      </div>
                    </div>

                    <div className="service-row__desc-col">
                      {service.paragraphs.map((text, pIdx) => (
                        <p key={pIdx}>{text}</p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
