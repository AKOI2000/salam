"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotionPreference } from "@/app/context/MotionContext";
import {
  getOptimizedCloudinaryImage,
  getOptimizedCloudinaryVideo,
} from "@/app/_lib/cloudinaryMedia";

function HoverVideoCard({ thumbnail, video, alt, title, excerpt }) {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const { motionPaused } = useMotionPreference();

  const optimizedThumb = getOptimizedCloudinaryImage(thumbnail, { width: 1000 });
  const optimizedVideo = getOptimizedCloudinaryVideo(video, { tier: "preview" });

  const words = excerpt ? excerpt.trim().split(/\s+/) : [];
  const displayExcerpt =
    words.length > 30 ? `${words.slice(0, 30).join(" ")}...` : excerpt;

  useEffect(() => {
    if (motionPaused && videoRef.current) {
      videoRef.current.pause();
    }
  }, [motionPaused]);

  const handleMouseEnter = async () => {
    setIsHovered(true);
    if (!video || !videoRef.current || motionPaused) return;
    try {
      await videoRef.current.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="work-img-box"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="work-img-box__ratio">
        {optimizedThumb && (
          <Image
            src={optimizedThumb}
            alt={alt || title || "Project thumbnail"}
            width={900}
            height={600}
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={
              typeof optimizedThumb === "string" &&
              optimizedThumb.includes("res.cloudinary.com")
            }
            className={isHovered && videoReady && !motionPaused ? "hidden" : ""}
          />
        )}

        {optimizedVideo && (
          <video
            ref={videoRef}
            src={optimizedVideo}
            muted
            loop
            playsInline
            preload="none"
            onCanPlay={() => setVideoReady(true)}
            className={isHovered && videoReady && !motionPaused ? "visible" : ""}
          />
        )}

        <div className="work-img-box__overlay">
          <div className="work-img-box__content">
            <h6>{title}</h6>
            {displayExcerpt ? <p>{displayExcerpt}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HoverVideoCard;
