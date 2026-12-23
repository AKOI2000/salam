"use server";

import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { createLeadApi, deleteLeadApi, updateLeadApi } from "./leadsAPI";
import { logActivityApi } from "./activityAPI";
import { requireAuth } from "@/lib/requireAuth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const ALLOWED_LEAD_STATUSES = new Set(["new", "contacted", "converted"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendLead(formData) {
  try {
    // Honeypot anti-spam trap: bots often auto-fill hidden fields
    const honeypot = formData.get("website");
    if (typeof honeypot === "string" && honeypot.trim().length > 0) {
      return { success: true };
    }

    const headersList = await headers();
    const ip = getClientIp(headersList);
    const rate = checkRateLimit(`lead:ip:${ip}`, {
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rate.allowed) {
      return {
        success: false,
        error: "Too many submissions. Please wait a few minutes and try again.",
      };
    }

    const rawName = formData.get("name");
    const rawEmail = formData.get("email");
    const rawPhone = formData.get("phone");
    const rawMessage = formData.get("message");

    const name = typeof rawName === "string" ? rawName.trim() : "";
    const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
    const phone = typeof rawPhone === "string" ? rawPhone.trim() : "";
    const message = typeof rawMessage === "string" ? rawMessage.trim() : "";

    if (!name || name.length > 120) {
      return { success: false, error: "Please enter a valid name." };
    }
    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return { success: false, error: "Please enter a valid email address." };
    }
    if (!phone || phone.length > 40) {
      return { success: false, error: "Please enter a valid phone number." };
    }
    if (!message || message.length > 5000) {
      return { success: false, error: "Please enter a message (under 5000 characters)." };
    }

    await createLeadApi({ name, email, phone, message });

    await logActivityApi({
      type: "lead",
      action: "created",
      message: `New lead from ${name}`,
    });

    updateTag("leads");
    updateTag("activity");
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error) {
    if (error.code === "P2002") {
      return {
        success: false,
        error: "We already have a message from this email address.",
      };
    }
    console.error("[sendLead]", error);
    return {
      success: false,
      error: "Could not send your message. Please try again later.",
    };
  }
}

export async function updateLeadStatus(id, status) {
  try {
    if (!id || typeof id !== "string") {
      return { success: false, error: "No lead ID provided" };
    }
    await requireAuth();

    if (!ALLOWED_LEAD_STATUSES.has(status)) {
      return { success: false, error: "Invalid lead status." };
    }

    await updateLeadApi(id, { status });

    await logActivityApi({
      type: "lead",
      action: "updated",
      message: `Lead status updated to ${status}`,
    });

    updateTag("leads");
    updateTag("activity");
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error) {
    console.error("[updateLeadStatus]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Could not update lead status.",
    };
  }
}

export async function deleteLead(id) {
  try {
    if (!id || typeof id !== "string") {
      return { success: false, error: "No lead ID provided" };
    }
    await requireAuth();

    await deleteLeadApi(id);

    await logActivityApi({
      type: "lead",
      action: "deleted",
      message: `Lead deleted`,
    });

    updateTag("leads");
    updateTag("activity");
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error) {
    console.error("[deleteLead]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Could not delete lead.",
    };
  }
}
