"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useTransition, useState } from "react";
import { login } from "@/app/_lib/auth-actions";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    startTransition(async () => {
      const result = await login(data);
      if (result?.error) {
        toast.error(result.error);
      }
    });
  };

  return (
    <div className="login-shell">
      {/* Left cinematic dark art panel */}
      <div className="login-visual" aria-hidden="true">
        <div className="login-visual__content">
          <h2>
            Motion that makes
            <br />
            brands impossible
            <br />
            to ignore.
          </h2>
        </div>

        {/* Fluted amber/bronze vertical light beams */}
        <div className="login-visual__glow">
          <span className="beam beam--1" />
          <span className="beam beam--2" />
          <span className="beam beam--3" />
          <span className="beam beam--4" />
        </div>
        <div className="login-visual__flutes" />
      </div>

      {/* Right clean monochrome form panel */}
      <div className="login-box">
        <div className="login-box__brand">
          <div className="login-box__logo-wrap">
            <Image
              src="/MO SALAM-01.png"
              alt="Mo Salam"
              width={140}
              height={84}
              priority
              className="login-box__logo"
            />
          </div>
          <h3>Sign In</h3>
          <p>Welcome back to Salam Studio — enter your credentials</p>
        </div>

        <hr className="login-box__divider" />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-box">
            <label htmlFor="login-email">Your email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@moosalam.com"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <span>{errors.email.message}</span>}
          </div>

          <div className="input-box">
            <label htmlFor="login-password">Password</label>
            <div className="input-password">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••••••"
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="input-password__toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <span>{errors.password.message}</span>}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="btn-dashboard-primary btn-dashboard-accent login-submit"
          >
            {isPending ? "Signing in..." : "Sign in to Studio"}
          </button>
        </form>

        <p className="login-box__footer">
          Looking for the portfolio?{" "}
          <Link href="/">Return to moosalam.com</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
