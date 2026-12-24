"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

const SERVICES = [
  {
    num: "01",
    title: "MOTION DESIGN",
    footnote: "Complete motion solution from 0 to 100%",
    paragraphs: [
      "Building dynamic brand films, product explainers, and kinetic typography tailored to real campaign goals and audience attention.",
      "Every cut, easing curve, and sound hit is choreographed so your message lands with clarity across broadcast, web, and social feeds.",
    ],
    deliverables: [
      "Brand Films",
      "Explainer Videos",
      "Kinetic Typography",
      "Social Launch Cutdowns",
    ],
  },
  {
    num: "02",
    title: "BRAND ANIMATION",
    footnote: "Living visual systems engineered to scale",
    paragraphs: [
      "Translating static brand identities into living motion languages—logo animations, transition systems, and bespoke broadcast packages.",
      "Delivered with reusable motion rules and modular templates so your internal team can ship consistently at speed.",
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
      "Sculptural 3D product reveals, stylized simulations, and tactile lighting studies designed to make launches stop the scroll.",
      "Blending clean industrial materiality with bold art direction for unmistakable campaign presence.",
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
    footnote: "Concept, styleframes & final finishing",
    paragraphs: [
      "Partnering directly with agencies, marketing leads, and founders from rough concept to final master delivery.",
      "Includes narrative treatment, storyboards, styleframes, edit supervision, and multi-format delivery optimization.",
    ],
    deliverables: [
      "Storyboards",
      "Styleframes",
      "Edit Direction",
      "Campaign Rollout",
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
