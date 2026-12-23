"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createNewProject } from "../_lib/projects-actions";
import { uploadToCloudinaryClient } from "../_lib/uploadToCloudinaryClient";
import { useModal } from "./Modal";

function AddProjectForm() {
  const [statusText, setStatusText] = useState("");
  const router = useRouter();
  const { close: onCloseModal } = useModal();
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const isSubmitting = statusText !== "";

  async function onSubmit(data) {
    try {
      const thumbnailFile = data.thumbnail?.[0] ?? null;
      const previewVideoFile = data.preview_video?.[0] ?? null;
      const coverImageFile = data.cover_image?.[0] ?? null;

      let thumbnail = null;
      let previewVideo = null;
      let coverImage = null;

      if (thumbnailFile || previewVideoFile || coverImageFile) {
        setStatusText("Uploading media...");
        [thumbnail, previewVideo, coverImage] = await Promise.all([
          thumbnailFile
            ? uploadToCloudinaryClient(thumbnailFile, "image")
            : Promise.resolve(null),
          previewVideoFile
            ? uploadToCloudinaryClient(previewVideoFile, "video")
            : Promise.resolve(null),
          coverImageFile
            ? uploadToCloudinaryClient(coverImageFile, "image")
            : Promise.resolve(null),
        ]);
      }

      setStatusText("Creating project...");
      const result = await createNewProject({
        title: data.title,
        excerpt: data.excerpt,
        thumbnail,
        previewVideo,
        coverImage,
      });

      if (result.success) {
        toast.success("Project added successfully");
        reset();
        onCloseModal?.();
        router.push(`/admin/projects/${result.slug}`);
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setStatusText("");
    }
  }

  return (
    <div className="add-project-box">
      <h3>Add new Project</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-box">
          <input
            type="text"
            placeholder="Project Title"
            {...register("title", { required: "This field is required" })}
          />
          {errors.title && <span>{errors.title.message}</span>}
        </div>

        <div className="input-box">
          <textarea
            placeholder="Short Description..."
            {...register("excerpt", {
              required: "This field is required",
            })}
          />
          {errors.excerpt && <span>{errors.excerpt.message}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="add-thumbnail">Homepage Thumbnail</label>
          <input
            type="file"
            id="add-thumbnail"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            {...register("thumbnail")}
          />
        </div>

        <div className="input-group">
          <label htmlFor="add-preview-video">Homepage Preview Video</label>
          <input
            type="file"
            id="add-preview-video"
            accept="video/mp4,video/webm,video/quicktime"
            {...register("preview_video")}
          />
        </div>

        <div className="input-group">
          <label htmlFor="add-cover-image">Case Study Cover</label>
          <input
            type="file"
            id="add-cover-image"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            {...register("cover_image")}
          />
        </div>

        <div className="input-box">
          <button className="btn-dashboard-primary" disabled={isSubmitting}>
            {statusText || "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProjectForm;
