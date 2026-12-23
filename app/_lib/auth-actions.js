"use server";

import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSessionToken } from "@/lib/session";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

// Dummy bcrypt hash used to equalize response timing when a user is not found
const DUMMY_PASSWORD_HASH =
  "$2b$10$CwTycUXWue0Thq9StjUM0uJ8u1l1Q5xV6xP9xR2kG8vA1zH3nE4mO";

export async function login({ email, password } = {}) {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password ||
    email.length > 254 ||
    password.length > 128
  ) {
    return { error: "Invalid email or password" };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const headersList = await headers();
  const ip = getClientIp(headersList);

  const ipLimit = checkRateLimit(`login:ip:${ip}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  const accountLimit = checkRateLimit(`login:acct:${normalizedEmail}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!ipLimit.allowed || !accountLimit.allowed) {
    return { error: "Too many login attempts. Please try again later." };
  }

  const user = await prisma.adminUser.findUnique({
    where: { email: normalizedEmail },
  });

  const isValid = await bcrypt.compare(
    password,
    user ? user.passwordHash : DUMMY_PASSWORD_HASH
  );

  if (!user || !isValid) {
    return { error: "Invalid email or password" };
  }

  const token = await createSessionToken({ userId: user.id, email: user.email });

  const cookieStore = await cookies();
  cookieStore.set("admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set("admin_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });
  redirect("/login");
}
