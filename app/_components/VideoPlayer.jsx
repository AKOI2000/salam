"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  IoPlay,
  IoPause,
  IoVolumeHigh,
  IoVolumeMute,
  IoExpand,
  IoContract,
} from "react-icons/io5";
import {
  getOptimizedCloudinaryVideo,
  getCloudinaryVideoPoster,
} from "@/app/_lib/cloudinaryMedia";

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function detectAspectLabel(w, h) {
  if (!w || !h) return null;
  const ratio = w / h;
  if (ratio < 0.65) return "9:16 VERTICAL";
  if (ratio < 0.88) return "4:5 PORTRAIT";
  if (ratio <= 1.12) return "1:1 SQUARE";
  if (ratio <= 1.45) return "4:3 CLASSIC";
  if (ratio <= 1.92) return "16:9 WIDESCREEN";
  return "21:9 CINEMA";
}

function VideoPlayer({ src, poster, onDimensions }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const railRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [aspectLabel, setAspectLabel] = useState(null);
  const [isVertical, setIsVertical] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const togglePlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused || vid.ended) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const container = wrapRef.current;
    const vid = videoRef.current;
    if (!container) return;

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (vid?.webkitEnterFullscreen) {
      vid.webkitEnterFullscreen();
    }
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const syncMeta = () => {
      if (vid.duration && Number.isFinite(vid.duration)) {
        setDuration(vid.duration);
      }
      if (vid.videoWidth && vid.videoHeight) {
        setIsVertical(vid.videoHeight > vid.videoWidth);
        setAspectLabel(detectAspectLabel(vid.videoWidth, vid.videoHeight));
        onDimensions?.(vid.videoWidth, vid.videoHeight);
      }
    };

    vid.addEventListener("loadedmetadata", syncMeta);
    let rafId = null;
    if (vid.readyState >= 1) {
      rafId = requestAnimationFrame(syncMeta);
    }

    return () => {
      vid.removeEventListener("loadedmetadata", syncMeta);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [src, onDimensions]);

  useEffect(() => {
    function onFsChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const seekFromClientX = useCallback((clientX) => {
    const rail = railRef.current;
    const vid = videoRef.current;
    if (!rail || !vid || !vid.duration) return;
    const rect = rail.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    vid.currentTime = pct * vid.duration;
    setCurrentTime(vid.currentTime);
  }, []);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    setIsScrubbing(true);
    seekFromClientX(e.clientX);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isScrubbing) return;
    seekFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isScrubbing) return;
    setIsScrubbing(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e) => {
    const vid = videoRef.current;
    if (!vid) return;
    if (e.key === " " || e.key === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "m" || e.key === "M") {
      toggleMute();
    } else if (e.key === "f" || e.key === "F") {
      toggleFullscreen();
    } else if (e.key === "ArrowRight") {
      vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 5);
    } else if (e.key === "ArrowLeft") {
      vid.currentTime = Math.max(0, vid.currentTime - 5);
    }
  };

  const progress =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const optimizedSrc = getOptimizedCloudinaryVideo(src, { tier: "showcase" });
  const resolvedPoster = poster || getCloudinaryVideoPoster(src, { width: 1200 });

  return (
    <div
      ref={wrapRef}
      className={`studio-player ${isPlaying ? "is-playing" : "is-paused"} ${
        isVertical ? "is-vertical" : ""
      } ${isFullscreen ? "is-fullscreen" : ""}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Case study video player"
    >
      <div className="studio-player__stage" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={optimizedSrc}
          poster={resolvedPoster || undefined}
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            setDuration(vid.duration || 0);
            if (vid.videoWidth && vid.videoHeight) {
              setIsVertical(vid.videoHeight > vid.videoWidth);
              setAspectLabel(detectAspectLabel(vid.videoWidth, vid.videoHeight));
              if (onDimensions) {
                onDimensions(vid.videoWidth, vid.videoHeight);
              }
            }
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="studio-player__video"
        />

        {aspectLabel && (
          <span className="studio-player__aspect" aria-hidden="true">
            {aspectLabel}
          </span>
        )}

        <button
          type="button"
          className="studio-player__big-play"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          data-cursor-grow
        >
          <IoPlay />
        </button>

        <div
          className="studio-player__hud"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="studio-player__btn"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            data-cursor-grow
          >
            {isPlaying ? <IoPause /> : <IoPlay />}
          </button>

          <div
            ref={railRef}
            className="studio-player__scrub"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            role="slider"
            aria-label="Seek video timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
          >
            <div className="studio-player__track">
              <div
                className="studio-player__fill"
                style={{ width: `${progress}%` }}
              />
              <span
                className="studio-player__thumb"
                style={{ left: `${progress}%` }}
              />
            </div>
          </div>

          <span className="studio-player__time">
            {formatTime(currentTime)} <i>/</i> {formatTime(duration)}
          </span>

          <button
            type="button"
            className="studio-player__btn"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            data-cursor-grow
          >
            {isMuted ? <IoVolumeMute /> : <IoVolumeHigh />}
          </button>

          <button
            type="button"
            className="studio-player__btn"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            data-cursor-grow
          >
            {isFullscreen ? <IoContract /> : <IoExpand />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
