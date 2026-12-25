"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Link } from "next-view-transitions";
import { IoCopyOutline, IoCheckmark } from "react-icons/io5";
import { sendLead } from "../_lib/leads-actions";

const SCOPES = [
  "Brand Film",
  "Motion Identity",
  "3D & CGI",
  "Launch Visuals",
  "Creative Direction",
];

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/og.salam/" },
  { label: "X / Twitter", href: "https://x.com/mo_abdulsalam1" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdulsalam-mohammed-06084a174/",
  },
  { label: "Behance", href: "https://www.behance.net/abdulsamohamme2" },
];

const NAV_LINKS = [
  { label: "Index", href: "/" },
  { label: "Selected Work", href: "/portfolio" },
  { label: "About", href: "/about" },
];

const CONTACT_EMAIL = "abdulsalammohammed676@gmail.com";

function FooterCTA() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState(null);
  const [selectedScopes, setSelectedScopes] = useState([]);
  const [copied, setCopied] = useState(false);

  function toggleScope(scope) {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  function onSubmit(data) {
    setStatusMessage(null);
    const scopePrefix = selectedScopes.length
      ? `[Scope: ${selectedScopes.join(", ")}]\n\n`
      : "";

    const formData = new FormData();
    formData.append("name", data.name ?? "");
    formData.append("email", data.email ?? "");
    formData.append("phone", data.phone ?? "");
    formData.append("message", `${scopePrefix}${data.message ?? ""}`);
    formData.append("website", data.website ?? "");

    startTransition(async () => {
      const response = await sendLead(formData);
      if (response?.success) {
        reset();
        setSelectedScopes([]);
        setStatusMessage({
          type: "success",
          text: "Brief received! I’ll get back to you within 24 hours.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text:
            response?.error || "Could not send your message. Please try again.",
        });
      }
    });
  }

  return (
    <div className="footer-cta">
      {/* Left Column: Studio Pitch + Direct Email Copy + Editorial Directory */}
      <div className="footer-cta__copy">
        <span className="section-eyebrow">
          <i className="footer-cta__dot" aria-hidden="true" />
          Open for commissions
        </span>

        <h5 className="footer-cta__title">
          Let&apos;s craft something{" "}
          <span>
            impossible to ignore<em className="footer-cta__period">.</em>
          </span>
        </h5>

        <button
          type="button"
          onClick={handleCopyEmail}
          className={`footer-cta__email-pill ${copied ? "is-copied" : ""}`}
          data-cursor-grow
        >
          <span>{copied ? "Copied to clipboard" : CONTACT_EMAIL}</span>
          <span className="footer-cta__email-icon" aria-hidden="true">
            {copied ? <IoCheckmark /> : <IoCopyOutline />}
          </span>
        </button>

        <div className="footer-cta__directory">
          <div className="footer-cta__dir-col">
            <span className="footer-cta__dir-label">Explore</span>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} data-cursor-grow>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-cta__dir-col">
            <span className="footer-cta__dir-label">Connect</span>
            <ul>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-grow
                  >
                    <span>{social.label}</span>
                    <span className="footer-cta__dir-arrow">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Right Column: Minimal Architectural Hairline Brief Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="footer-form" noValidate>
        {/* Honeypot anti-spam field — hidden from humans */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-9999px",
            width: 1,
            height: 1,
            opacity: 0,
          }}
          {...register("website")}
        />

        {/* Scope Selector Chips */}
        <div className="footer-form__scopes">
          <span className="footer-form__label">00 / Project Scope</span>
          <div className="footer-form__chips">
            {SCOPES.map((scope) => {
              const active = selectedScopes.includes(scope);
              return (
                <button
                  key={scope}
                  type="button"
                  onClick={() => toggleScope(scope)}
                  className={`footer-form__chip ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  data-cursor-grow
                >
                  {scope}
                </button>
              );
            })}
          </div>
        </div>

        <div className="footer-form__row">
          <div className="footer-form__field">
            <label htmlFor="footer-name" className="footer-form__label">
              01 / Your Name
            </label>
            <input
              id="footer-name"
              type="text"
              placeholder="Jane Doe"
              aria-invalid={Boolean(errors.name)}
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p role="alert" className="footer-cta__error">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="footer-form__field">
            <label htmlFor="footer-email" className="footer-form__label">
              02 / Email Address
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="jane@brand.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p role="alert" className="footer-cta__error">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="footer-form__field">
          <label htmlFor="footer-phone" className="footer-form__label">
            03 / Phone or WhatsApp
          </label>
          <input
            id="footer-phone"
            type="text"
            placeholder="+234 800 000 0000"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone", { required: "Phone number is required" })}
          />
          {errors.phone && (
            <p role="alert" className="footer-cta__error">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="footer-form__field">
          <label htmlFor="footer-message" className="footer-form__label">
            04 / Tell me about the project
          </label>
          <textarea
            id="footer-message"
            rows={3}
            placeholder="Timeline, deliverables, and what you want the audience to feel..."
            aria-invalid={Boolean(errors.message)}
            {...register("message", { required: "Message is required" })}
          />
          {errors.message && (
            <p role="alert" className="footer-cta__error">
              {errors.message.message}
            </p>
          )}
        </div>

        {statusMessage && (
          <p
            role="status"
            className={`footer-cta__status footer-cta__status--${statusMessage.type}`}
          >
            {statusMessage.text}
          </p>
        )}

        <div className="footer-form__actions">
          <div className="bracket-btn-wrap">
            <button
              className="footer-cta__submit"
              disabled={isPending}
              data-cursor-grow
            >
              {isPending ? "SENDING BRIEF..." : "LEAVE A REQUEST ↗"}
            </button>
          </div>
          <span className="footer-form__note">Avg. reply &lt; 24 hrs</span>
        </div>
      </form>
    </div>
  );
}

export default FooterCTA;
