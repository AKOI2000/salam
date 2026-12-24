"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { IoArrowBack, IoArrowForward, IoClose } from "react-icons/io5";

const EASE = [0.22, 1, 0.36, 1];

// Natural-aspect-ratio frames with varied editorial heights, aligned cleanly to the top edge
const CAROUSEL_IMAGES = [
  { id: 1, imageSrc: "/about/3-wise-men.jpeg", caption: "3 wise men", tier: "md" },
  { id: 2, imageSrc: "/about/Ademiiiii.jpeg", caption: "Ademiiiii", tier: "sm" },
  { id: 3, imageSrc: "/about/All-I-do-is-win.jpeg", caption: "All I do is win", tier: "lg" },
  { id: 4, imageSrc: "/about/Brazil-Shirt.jpeg", caption: "Brazil Shirt", tier: "md" },
  { id: 5, imageSrc: "/about/Childhood.jpeg", caption: "Childhood", tier: "lg" },
  { id: 6, imageSrc: "/about/Cooking.jpeg", caption: "Cooking", tier: "sm" },
  { id: 7, imageSrc: "/about/Fake-life.jpeg", caption: "Fake life", tier: "md" },
  { id: 8, imageSrc: "/about/Gym bro.jpeg", caption: "Gym bro", tier: "lg" },
  { id: 9, imageSrc: "/about/Looking-at-the-horizon.jpeg", caption: "Looking at the horizon", tier: "sm" },
  { id: 10, imageSrc: "/about/Love-them-to-the-moon-and-back.jpeg", caption: "Love them to the moon and back", tier: "md" },
  { id: 11, imageSrc: "/about/Me-being-me.jpeg", caption: "Me being me", tier: "lg" },
  { id: 12, imageSrc: "/about/Me-Pouting.jpeg", caption: "Me Pouting", tier: "sm" },
  { id: 13, imageSrc: "/about/Millenial-ways.jpeg", caption: "Millenial ways", tier: "md" },
  { id: 14, imageSrc: "/about/My-baby-took-me-out.jpeg", caption: "My baby took me out", tier: "lg" },
  { id: 15, imageSrc: "/about/My-baby.jpeg", caption: "My baby", tier: "md" },
  { id: 16, imageSrc: "/about/My-Home-town.jpeg", caption: "My Home town", tier: "sm" },
  { id: 17, imageSrc: "/about/Okan-lomo.jpeg", caption: "Okan lomo", tier: "lg" },
  { id: 18, imageSrc: "/about/Olumo Rock.jpeg", caption: "Olumo Rock", tier: "md" },
  { id: 19, imageSrc: "/about/On top of the world.jpeg", caption: "On top of the world", tier: "lg" },
  { id: 20, imageSrc: "/about/The Calm before the Storm.jpeg", caption: "The Calm before the Storm", tier: "sm" },
];

export default function Carousel() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const total = CAROUSEL_IMAGES.length;

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % total));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, total]);

  const activePhoto =
    lightboxIdx !== null ? CAROUSEL_IMAGES[lightboxIdx] : null;

  return (
    <section className="about-gallery">
      {/* Subtle Top Meta Strip */}
      <div className="about-gallery__top">
        <span className="section-eyebrow">
          <i className="about-gallery__dot" aria-hidden="true" />
          Behind the timeline
        </span>

        <p className="about-gallery__hint">
          <span>Hover to pause</span>
          <span className="about-gallery__hint-sep" aria-hidden="true">
            ·
          </span>
          <span>Click any frame to inspect</span>
        </p>
      </div>

      {/* Top-Aligned Natural-Aspect-Ratio Editorial Filmstrip */}
      <div className="carousel-wrapper">
        <div className="carousel-track">
          {[0, 1].map((dup) => (
            <div
              className="carousel-inner"
              key={dup}
              aria-hidden={dup === 1}
            >
              {CAROUSEL_IMAGES.map((img, idx) => (
                <button
                  type="button"
                  key={`${dup}-${img.id}`}
                  className={`carousel-card carousel-card--${img.tier}`}
                  onClick={() => setLightboxIdx(idx)}
                  data-cursor-label="INSPECT +"
                  aria-label={`Inspect photo: ${img.caption}`}
                >
                  <div className="carousel-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="carousel-img"
                      src={img.imageSrc}
                      alt={img.caption}
                      loading={idx < 6 && dup === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="carousel-card__meta">
                    <span className="carousel-card__caption">
                      {img.caption}
                    </span>
                    <span className="carousel-card__num">
                      FRAME {String(img.id).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/*
      <div className="about-gallery__bar">
        <div className="about-gallery__counter" aria-live="polite">
          <span className="about-gallery__counter-num">
            {String(total).padStart(2, "0")}
          </span>
          <span className="about-gallery__counter-sub">TOTAL FRAMES</span>
        </div>

        <h1 className="about-gallery__display">GALLERY</h1>
      </div>
      */}

      {/* Interactive Fullscreen Cinema Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              className="gallery-lightbox__dialog"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="gallery-lightbox__top">
                <span className="gallery-lightbox__count">
                  FRAME {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="gallery-lightbox__close"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                >
                  <IoClose />
                </button>
              </div>

              <div className="gallery-lightbox__stage">
                <div className="gallery-lightbox__stage-frame">
                  <Image
                    src={activePhoto.imageSrc}
                    alt={activePhoto.caption}
                    fill
                    sizes="90vw"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>

              <div className="gallery-lightbox__foot">
                <p className="gallery-lightbox__caption">
                  {activePhoto.caption}
                </p>

                <div className="gallery-lightbox__nav">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) => (prev - 1 + total) % total)
                    }
                    aria-label="Previous photo"
                  >
                    <IoArrowBack />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((prev) => (prev + 1) % total)}
                    aria-label="Next photo"
                  >
                    <IoArrowForward />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
