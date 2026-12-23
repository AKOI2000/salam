"use server";

import slugify from "slugify";
import { revalidatePath, updateTag } from "next/cache";
import { deleteFromCloudinary, validateCloudinaryAsset } from "./helpers";
import { logActivityApi } from "./activityAPI";
import {
  createProjectApi,
  deleteProjectApi,
  getProjectByIdApi,
  updateProjectApi,
  updateProjectChecklist,
  deleteMetaDataApi,
} from "./projectsAPI";
import { translatePrismaError } from "./errorMessage";
import { requireAuth } from "@/lib/requireAuth";

const ALLOWED_CHECKLIST_FIELDS = new Set(["featured", "published"]);

async function cleanupUploadedAssets(assets) {
  const valid = assets.filter((a) => a?.publicId);
  if (valid.length === 0) return;

  const results = await Promise.allSettled(
    valid.map((a) => deleteFromCloudinary(a.publicId, a.resourceType))
  );
  const failed = results.filter((r) => r.status === "rejected");
  if (failed.length > 0) {
    console.error("Failed to clean up Cloudinary assets:", failed);
  }
}

export async function createNewProject(payload) {
  const newlyUploaded = [];
  try {
    await requireAuth();

    const title = typeof payload?.title === "string" ? payload.title.trim() : "";
    const excerpt =
      typeof payload?.excerpt === "string" ? payload.excerpt.trim() : "";

    if (!title) {
      return { success: false, error: "Project title is required." };
    }
    if (title.length > 200) {
      return { success: false, error: "Project title is too long." };
    }
    if (excerpt.length > 2000) {
      return { success: false, error: "Description is too long." };
    }

    const thumbnailUpload = validateCloudinaryAsset(payload?.thumbnail);
    const previewVideoUpload = validateCloudinaryAsset(payload?.previewVideo);
    const coverUpload = validateCloudinaryAsset(payload?.coverImage);

    if (thumbnailUpload) newlyUploaded.push(thumbnailUpload);
    if (previewVideoUpload) newlyUploaded.push(previewVideoUpload);
    if (coverUpload) newlyUploaded.push(coverUpload);

    const slug = slugify(title, { lower: true, strict: true });
    if (!slug) {
      await cleanupUploadedAssets(newlyUploaded);
      return {
        success: false,
        error: "Project title must include letters or numbers.",
      };
    }

    const project = {
      title,
      slug,
      excerpt: excerpt || null,
      thumbnail: thumbnailUpload?.url ?? null,
      thumbnailPublicId: thumbnailUpload?.publicId ?? null,
      thumbnailResourceType: thumbnailUpload?.resourceType ?? null,
      previewVideoUrl: previewVideoUpload?.url ?? null,
      previewVideoPublicId: previewVideoUpload?.publicId ?? null,
      previewVideoResourceType: previewVideoUpload?.resourceType ?? null,
      coverImage: coverUpload?.url ?? null,
      coverImagePublicId: coverUpload?.publicId ?? null,
      coverImageResourceType: coverUpload?.resourceType ?? null,
    };

    try {
      await createProjectApi(project);
    } catch (error) {
      console.error("[createNewProject]", error);
      await cleanupUploadedAssets(newlyUploaded);
      return { success: false, error: translatePrismaError(error) };
    }

    await logActivityApi({
      type: "project",
      action: "created",
      message: `New project created: ${title}`,
    });

    updateTag("projects");
    updateTag("activity");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/admin/projects");
    return { success: true, slug };
  } catch (error) {
    console.error("[createNewProject]", error);
    await cleanupUploadedAssets(newlyUploaded);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Something went wrong. Please try again.",
    };
  }
}

export async function updateProject(payload) {
  const newlyUploaded = [];
  try {
    await requireAuth();

    const projectId =
      typeof payload?.id === "string" ? payload.id.trim() : "";
    if (!projectId) {
      return { success: false, error: "Project ID is required." };
    }

    // Load authoritative record from the database instead of trusting client JSON
    const existingProject = await getProjectByIdApi(projectId);
    if (!existingProject) {
      return {
        success: false,
        error: "This project no longer exists — it may have been deleted.",
      };
    }

    const title =
      typeof payload?.title === "string"
        ? payload.title.trim()
        : existingProject.title;
    const excerpt =
      typeof payload?.excerpt === "string"
        ? payload.excerpt.trim()
        : existingProject.excerpt ?? "";

    if (!title) {
      return { success: false, error: "Project title is required." };
    }
    if (title.length > 200) {
      return { success: false, error: "Project title is too long." };
    }
    if (excerpt.length > 2000) {
      return { success: false, error: "Description is too long." };
    }

    const thumbnailUpload = validateCloudinaryAsset(payload?.thumbnail);
    const previewVideoUpload = validateCloudinaryAsset(payload?.previewVideo);
    const coverUpload = validateCloudinaryAsset(payload?.coverImage);

    if (thumbnailUpload) newlyUploaded.push(thumbnailUpload);
    if (previewVideoUpload) newlyUploaded.push(previewVideoUpload);
    if (coverUpload) newlyUploaded.push(coverUpload);

    const updatedData = {};
    const assetsToDeleteAfterSave = [];
    let newSlug = existingProject.slug;

    if (title !== existingProject.title) {
      const candidateSlug = slugify(title, { lower: true, strict: true });
      if (!candidateSlug) {
        await cleanupUploadedAssets(newlyUploaded);
        return {
          success: false,
          error: "Project title must include letters or numbers.",
        };
      }
      updatedData.title = title;
      newSlug = candidateSlug;
      updatedData.slug = newSlug;
    }

    if (excerpt !== (existingProject.excerpt ?? "")) {
      updatedData.excerpt = excerpt;
    }

    if (thumbnailUpload) {
      if (existingProject.thumbnailPublicId) {
        assetsToDeleteAfterSave.push({
          publicId: existingProject.thumbnailPublicId,
          resourceType: existingProject.thumbnailResourceType ?? "image",
        });
      }
      updatedData.thumbnail = thumbnailUpload.url;
      updatedData.thumbnailPublicId = thumbnailUpload.publicId;
      updatedData.thumbnailResourceType = thumbnailUpload.resourceType;
    }

    if (previewVideoUpload) {
      if (existingProject.previewVideoPublicId) {
        assetsToDeleteAfterSave.push({
          publicId: existingProject.previewVideoPublicId,
          resourceType: existingProject.previewVideoResourceType ?? "video",
        });
      }
      updatedData.previewVideoUrl = previewVideoUpload.url;
      updatedData.previewVideoPublicId = previewVideoUpload.publicId;
      updatedData.previewVideoResourceType = previewVideoUpload.resourceType;
    }

    if (coverUpload) {
      if (existingProject.coverImagePublicId) {
        assetsToDeleteAfterSave.push({
          publicId: existingProject.coverImagePublicId,
          resourceType: existingProject.coverImageResourceType ?? "image",
        });
      }
      updatedData.coverImage = coverUpload.url;
      updatedData.coverImagePublicId = coverUpload.publicId;
      updatedData.coverImageResourceType = coverUpload.resourceType;
    }

    // Update DB BEFORE deleting old Cloudinary assets so a failed DB write never destroys existing media
    try {
      await updateProjectApi(existingProject.id, updatedData);
    } catch (error) {
      console.error("[updateProject]", error);
      await cleanupUploadedAssets(newlyUploaded);
      return { success: false, error: translatePrismaError(error) };
    }

    // Now safe to delete replaced Cloudinary assets
    await cleanupUploadedAssets(assetsToDeleteAfterSave);

    await logActivityApi({
      type: "project",
      action: "updated",
      message: `Project updated: ${title}`,
    });

    updateTag("projects");
    updateTag("activity");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${existingProject.slug}`);
    revalidatePath(`/portfolio/${newSlug}`);
    revalidatePath("/admin/projects");
    revalidatePath(`/admin/projects/${newSlug}`);
    return { success: true, slug: newSlug };
  } catch (error) {
    console.error("[updateProject]", error);
    await cleanupUploadedAssets(newlyUploaded);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Something went wrong. Please try again.",
    };
  }
}

export async function deleteProject(id) {
  try {
    if (!id || typeof id !== "string") {
      return { success: false, error: "No project ID provided" };
    }
    await requireAuth();

    const project = await getProjectByIdApi(id);
    if (!project) {
      return { success: false, error: "Project not found." };
    }

    const assetsToDelete = [];
    if (project.thumbnailPublicId) {
      assetsToDelete.push({
        publicId: project.thumbnailPublicId,
        resourceType: project.thumbnailResourceType ?? "image",
      });
    }
    if (project.previewVideoPublicId) {
      assetsToDelete.push({
        publicId: project.previewVideoPublicId,
        resourceType: project.previewVideoResourceType ?? "video",
      });
    }
    if (project.coverImagePublicId) {
      assetsToDelete.push({
        publicId: project.coverImagePublicId,
        resourceType: project.coverImageResourceType ?? "image",
      });
    }

    for (const b of project.blocks) {
      if ((b.type === "image" || b.type === "video") && b.content?.publicId) {
        assetsToDelete.push({
          publicId: b.content.publicId,
          resourceType: b.content.resourceType ?? (b.type === "video" ? "video" : "image"),
        });
      }
    }

    await deleteMetaDataApi(id).catch(() => {});
    await deleteProjectApi(id);

    // Clean up Cloudinary after DB delete succeeds
    await cleanupUploadedAssets(assetsToDelete);

    await logActivityApi({
      type: "project",
      action: "deleted",
      message: `Project deleted: ${project.title}`,
    });

    updateTag("projects");
    updateTag("activity");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${project.slug}`);
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error) {
    console.error("[deleteProject]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Could not delete project. Please try again.",
    };
  }
}

export async function updateCheckList(id, slug, field, newValue) {
  try {
    if (!id || typeof id !== "string") {
      return { success: false, error: "No project ID provided" };
    }
    await requireAuth();

    if (!ALLOWED_CHECKLIST_FIELDS.has(field)) {
      return { success: false, error: "Invalid project setting." };
    }
    if (typeof newValue !== "boolean") {
      return { success: false, error: "Invalid value." };
    }

    await updateProjectChecklist(id, field, newValue);

    await logActivityApi({
      type: "project",
      action: "updated",
      message: `Project ${field} set to ${newValue}`,
    });

    updateTag("projects");
    updateTag("activity");
    revalidatePath("/");
    revalidatePath("/portfolio");
    if (slug) {
      revalidatePath(`/portfolio/${slug}`);
      revalidatePath(`/admin/projects/${slug}`);
    }
    return { success: true };
  } catch (error) {
    console.error("[updateCheckList]", error);
    return {
      success: false,
      error:
        error.message === "Unauthorized"
          ? "Unauthorized"
          : "Could not update project setting.",
    };
  }
}
