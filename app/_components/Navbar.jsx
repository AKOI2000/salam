"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "motion/react";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { IoMenuOutline, IoClose } from "react-icons/io5";
import LogoLink from "./LogoLink";
import { useMotionPreference } from "@/app/context/MotionContext";

const NAV_ITEMS = [
  { href: "/", label: "Index", num: "01", exact: true },
  { href: "/portfolio", label: "Work", num: "02", exact: false },
  { href: "/about", label: "About", num: "03", exact: true },
];

function formatTimecode(progress) {
  const totalFrames = Math.round(Math.min(1, Math.max(0, progress)) * 24 * 24);
  const secs = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  return `00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export default function Navbar() {
  const pathname = usePathname();
  const { motionPaused, toggleMotionPaused } = useMotionPreference();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timecode, setTimecode] = useState("00:00:00");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setTimecode(formatTimecode(latest));
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <>
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <div className="site-nav__inner">
          <div className="site-nav__left">
            <LogoLink />
            <div className="site-nav__tc" aria-hidden="true">
              <span
                className={`site-nav__tc-dot ${motionPaused ? "is-paused" : ""}`}
              />
              <span className="site-nav__tc-label">TC</span>
              <span className="site-nav__tc-val">{timecode}</span>
            </div>
          </div>

          <nav className="site-nav__center" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-nav__link ${active ? "is-active" : ""}`}
                  data-cursor-grow
                >
                  <span className="site-nav__num">{item.num}</span>
                  <span className="site-nav__roll">
                    <span className="site-nav__roll-top">{item.label}</span>
                    <span className="site-nav__roll-bottom" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="site-nav-keyframe"
                      className="site-nav__keyframe"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="site-nav__right">
            <button
              type="button"
              onClick={toggleMotionPaused}
              className={`site-nav__motion-btn ${motionPaused ? "is-paused" : ""}`}
              aria-pressed={motionPaused}
              title={motionPaused ? "Resume motion" : "Pause motion"}
              data-cursor-grow
            >
              <span className="site-nav__eq" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>{motionPaused ? "Paused" : "Motion"}</span>
            </button>

            <a
              href="#contact-footer"
              className="site-nav__cta"
              data-cursor-grow
            >
              <span className="site-nav__cta-roll">
                <span className="site-nav__cta-top">Start a project ↗</span>
                <span className="site-nav__cta-bottom" aria-hidden="true">
                  Start a project ↗
                </span>
              </span>
            </a>

            <button
              type="button"
              className="site-nav__burger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <IoClose /> : <IoMenuOutline />}
            </button>
          </div>
        </div>

        {/* Live After Effects Timeline Scrubber Progress Edge */}
        <div className="site-nav__timeline" aria-hidden="true">
          <motion.div
            className="site-nav__timeline-bar"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="site-nav__drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="site-nav__drawer-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`site-nav__drawer-link ${
                    isActive(item) ? "is-active" : ""
                  }`}
                >
                  <span className="site-nav__drawer-num">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <a
                href="#contact-footer"
                onClick={() => setMobileOpen(false)}
                className="site-nav__drawer-link site-nav__drawer-link--cta"
              >
                <span className="site-nav__drawer-num">04</span>
                <span>Start a project ↗</span>
              </a>
            </div>

            <div className="site-nav__drawer-foot">
              <button
                type="button"
                onClick={toggleMotionPaused}
                className={`site-nav__motion-btn ${motionPaused ? "is-paused" : ""}`}
              >
                <span className="site-nav__eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span>
                  {motionPaused ? "Resume motion" : "Pause motion"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
