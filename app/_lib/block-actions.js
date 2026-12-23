"use server";

import { revalidatePath, updateTag } from "next/cache";
import {
  deleteFromCloudinary,
  isSafeLinkUrl,
  validateCloudinaryAsset,
} from "./helpers";
import { saveProjectBlocksApi, getBlocksApi } from "./blocksApi";
import { logActivityApi } from "./activityAPI";
import { requireAuth } from "@/lib/requireAuth";

const VALID_BLOCK_TYPES = new Set([
  "heading",
  "subheading",
  "paragraph",
  "quote",
  "list",
  "image",
  "video",
  "link",
]);

// called by the dnd-kit editor's Save button — sends the full current block array
export async function saveBlocks(projectId, slug, blocks) {
  try {
    if (!projectId || typeof projectId !== "string") {
      return { success: false, error: "No project ID provided." };
    }
    await requireAuth();

    if (!Array.isArray(blocks)) {
      return { success: false, error: "Invalid blocks payload." };
    }

    for (const block of blocks) {
      if (!block || !VALID_BLOCK_TYPES.has(block.type)) {
        return { success: false, error: "Invalid block type." };
      }

      if (block.type === "image" || block.type === "video") {
        if (!block.content?.url) {
          return {
            success: false,
            error: `Cannot save: a ${block.type} block is missing its file — please upload one or remove the block.`,
          };
        }
        if (block.content?.publicId) {
          try {
            validateCloudinaryAsset({
              url: block.content.url,
              publicId: block.content.publicId,
              resourceType:
                block.content.resourceType ??
                (block.type === "video" ? "video" : "image"),
            });
          } catch (err) {
            return { success: false, error: `Invalid ${block.type} block: ${err.message}` };
          }
        }
      }

      if (block.type === "link") {
        if (!block.content?.url || !block.content?.label) {
          return {
            success: false,
            error: "Cannot save: a link block is missing its URL or label.",
          };
        }
        if (!isSafeLinkUrl(block.content.url)) {
          return {
            success: false,
            error:
              "Cannot save: link URLs must start with https://, http://, mailto:, or /.",
          };
        }
      }
    }

    let existingBlocks = [];
    try {
      existingBlocks = await getBlocksApi(projectId);
    } catch {
      return {
        success: false,
        error: "Could not load existing blocks to compare. Please try again.",
      };
    }

    // Diff by Cloudinary publicId (NOT block.id) because saveProjectBlocksApi
    // recreates block rows with new CUIDs on every save.
    const retainedPublicIds = new Set(
      blocks
        .filter((b) => (b.type === "image" || b.type === "video") && b.content?.publicId)
        .map((b) => b.content.publicId)
    );

    const removedMediaBlocks = existingBlocks.filter(
      (b) =>
        (b.type === "image" || b.type === "video") &&
        b.content?.publicId &&
        !retainedPublicIds.has(b.content.publicId)
    );

    // Save to DB FIRST so a database failure never destroys existing Cloudinary assets
    let savedBlocks;
    try {
      savedBlocks = await saveProjectBlocksApi(projectId, blocks);
    } catch {
      return {
        success: false,
        error:
          "Could not save blocks to the database. Your changes were not saved — please try again.",
      };
    }

    // Cloudinary cleanup runs after DB commit; failures shouldn't block the save
    if (removedMediaBlocks.length > 0) {
      const cleanupResults = await Promise.allSettled(
        removedMediaBlocks.map((b) =>
          deleteFromCloudinary(
            b.content.publicId,
            b.content.resourceType ?? (b.type === "video" ? "video" : "image")
          )
        )
      );
      const cleanupFailures = cleanupResults.filter(
        (r) => r.status === "rejected"
      );
      if (cleanupFailures.length > 0) {
        console.error(
          `${cleanupFailures.length} Cloudinary asset(s) failed to delete during block save`,
          cleanupFailures
        );
      }
    }

    await logActivityApi({
      type: "project",
      action: "updated",
      message: `Blocks updated for project`,
    });

    updateTag("projects");
    updateTag("activity");
    if (slug) {
      revalidatePath(`/portfolio/${slug}`);
      revalidatePath(`/admin/projects/${slug}`);
    }
    return { success: true, blocks: savedBlocks };
  } catch (error) {
    console.error("[saveBlocks]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Something went wrong. Please try again.",
    };
  }
}
