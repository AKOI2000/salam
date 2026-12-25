"use server";

import { revalidatePath, updateTag } from "next/cache";
import { upsertMetaDataApi } from "./projectsAPI";
import { logActivityApi } from "./activityAPI";
import { requireAuth } from "@/lib/requireAuth";

export async function saveMetaData(formData) {
  try {
    await requireAuth();

    const rawDeliverables = formData.get("deliverables");
    const rawTools = formData.get("tools");
    const rawClient = formData.get("client");
    const rawRole = formData.get("role");
    const rawTimeline = formData.get("timeline");
    const projectId = formData.get("project_id");
    const slug = formData.get("slug");

    if (typeof projectId !== "string" || !projectId.trim()) {
      return { success: false, error: "Project ID is required." };
    }

    const client = typeof rawClient === "string" ? rawClient.trim() : "";
    const role = typeof rawRole === "string" ? rawRole.trim() : "";
    const timeline = typeof rawTimeline === "string" ? rawTimeline.trim() : "";

    if (timeline && !/^[1-9]\d*$/.test(timeline)) {
      return {
        success: false,
        error:
          "Timeline must be a positive whole number of weeks (e.g. 1, 4, 52).",
      };
    }

    const deliverablesArray = (
      typeof rawDeliverables === "string" ? rawDeliverables : ""
    )
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const toolsArray = (typeof rawTools === "string" ? rawTools : "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    await upsertMetaDataApi(projectId, {
      client: client || null,
      role: role || null,
      timeline: timeline || null,
      deliverables: deliverablesArray,
      tools: toolsArray,
    });

    await logActivityApi({
      type: "project",
      action: "updated",
      message: client
        ? `Project metadata saved for client: ${client}`
        : "Project metadata saved",
    });

    updateTag("projects");
    updateTag("activity");
    revalidatePath("/");
    revalidatePath("/portfolio");
    if (typeof slug === "string" && slug.trim()) {
      revalidatePath(`/portfolio/${slug}`);
      revalidatePath(`/admin/projects/${slug}`);
    }
    return { success: true };
  } catch (error) {
    console.error("[saveMetaData]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Could not save project metadata. Please try again.",
    };
  }
}
