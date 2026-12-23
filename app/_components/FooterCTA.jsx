"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { sendLead } from "../_lib/leads-actions";

function FooterCTA() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState(null);

  function onSubmit(data) {
    setStatusMessage(null);
    const formData = new FormData();
    formData.append("name", data.name ?? "");
    formData.append("email", data.email ?? "");
    formData.append("phone", data.phone ?? "");
    formData.append("message", data.message ?? "");
    formData.append("website", data.website ?? "");

    startTransition(async () => {
      const response = await sendLead(formData);
      if (response?.success) {
        reset();
        setStatusMessage({
          type: "success",
          text: "Message sent! I’ll get back to you soon.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: response?.error || "Could not send your message. Please try again.",
        });
      }
    });
  }

  return (
    <div className="footer-cta">
      <h5>
        Curious about the magic we can create? <br /> Let’s bring your vision to
        life
      </h5>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="no-margin"
        noValidate
      >
        {/* Honeypot anti-spam field — hidden from humans */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
          {...register("website")}
        />

        <input
          type="text"
          placeholder="Your Name"
          aria-invalid={Boolean(errors.name)}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <p role="alert" style={{ color: "#ef4444", fontSize: "1.3rem", marginBottom: "1rem" }}>
            {errors.name.message}
          </p>
        )}

        <input
          type="email"
          placeholder="Your email"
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
          <p role="alert" style={{ color: "#ef4444", fontSize: "1.3rem", marginBottom: "1rem" }}>
            {errors.email.message}
          </p>
        )}

        <input
          type="text"
          placeholder="Your phone number"
          aria-invalid={Boolean(errors.phone)}
          {...register("phone", { required: "Phone number is required" })}
        />
        {errors.phone && (
          <p role="alert" style={{ color: "#ef4444", fontSize: "1.3rem", marginBottom: "1rem" }}>
            {errors.phone.message}
          </p>
        )}

        <textarea
          placeholder="Your Masterpiece Starts Here"
          aria-invalid={Boolean(errors.message)}
          {...register("message", { required: "Message is required" })}
        ></textarea>
        {errors.message && (
          <p role="alert" style={{ color: "#ef4444", fontSize: "1.3rem", marginBottom: "1rem" }}>
            {errors.message.message}
          </p>
        )}

        {statusMessage && (
          <p
            role="status"
            style={{
              color: statusMessage.type === "success" ? "#22c55e" : "#ef4444",
              fontSize: "1.4rem",
              marginBottom: "1.2rem",
            }}
          >
            {statusMessage.text}
          </p>
        )}

        <button className="btn-secondary" disabled={isPending}>
          {isPending ? "Sending..." : "Send It!"}
        </button>
      </form>
    </div>
  );
}

export default FooterCTA;
