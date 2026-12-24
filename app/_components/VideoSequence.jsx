"use client";

import { useCallback, useState } from "react";
import VideoPlayer from "./VideoPlayer";

/**
 * Smart Bento Video Sequence:
 * - Single video: renders 100% full width at exact natural aspect ratio (no 100vh cap).
 * - Multiple consecutive videos: automatically detects widescreen vs vertical/portrait ratios.
 *   Widescreen videos span full width (12 cols). Consecutive vertical/portrait/square videos
 *   arrange into a tight-gap bento grid (3-up for 9:16 triples, 2-up for pairs / 4:5 doubles)
 *   where every video fills 100% of its column width at exact natural height!
 */
export default function VideoSequence({ blocks = [] }) {
  const [ratios, setRatios] = useState({});

  const handleDimensions = useCallback((id, w, h) => {
    if (!w || !h) return;
    setRatios((prev) => {
      const nextRatio = w / h;
      if (prev[id] === nextRatio) return prev;
      return { ...prev, [id]: nextRatio };
    });
  }, []);

  if (!blocks.length) return null;

  // Single standalone video → 100% full width at exact natural ratio
  if (blocks.length === 1) {
    const block = blocks[0];
    if (!block?.content?.url) return null;
    return (
      <div className="block-video block-video--single">
        <VideoPlayer
          src={block.content.url}
          poster={block.content.poster}
          onDimensions={(w, h) => handleDimensions(block.id, w, h)}
        />
        {block.content.caption && (
          <p className="block-video__caption">{block.content.caption}</p>
        )}
      </div>
    );
  }

  // Compute balanced 12-col bento spans for consecutive videos
  const validBlocks = blocks.filter((b) => Boolean(b?.content?.url));
  const items = validBlocks.map((block) => {
    const ratio = ratios[block.id];
    const isWide = ratio !== undefined ? ratio > 1.2 : false;
    return { block, ratio, isWide };
  });

  // Group runs of non-wide videos so rows always sum cleanly to 12 columns (no orphan gaps!)
  const spanById = {};
  let run = [];

  const flushRun = () => {
    const len = run.length;
    if (len === 0) return;

    if (len === 1) {
      spanById[run[0].block.id] = 12;
    } else if (len === 2) {
      run.forEach((item) => {
        spanById[item.block.id] = 6;
      });
    } else if (len === 3) {
      run.forEach((item) => {
        spanById[item.block.id] = 4;
      });
    } else if (len === 4) {
      run.forEach((item) => {
        spanById[item.block.id] = 6;
      });
    } else {
      // 5+ vertical/portrait reels (e.g. Lush: 3x 9:16 top row + 2x 4:5 bottom row!)
      const remainder = len % 3;
      if (remainder === 2) {
        run.forEach((item, idx) => {
          spanById[item.block.id] = idx < len - 2 ? 4 : 6;
        });
      } else if (remainder === 1) {
        run.forEach((item, idx) => {
          spanById[item.block.id] = idx < len - 4 ? 4 : 6;
        });
      } else {
        run.forEach((item) => {
          spanById[item.block.id] = 4;
        });
      }
    }

    run = [];
  };

  for (const item of items) {
    if (item.isWide) {
      flushRun();
      spanById[item.block.id] = 12;
    } else {
      run.push(item);
    }
  }
  flushRun();

  return (
    <div className="video-bento">
      {validBlocks.map((block) => {
        const span = spanById[block.id] || 6;
        return (
          <div
            key={block.id}
            className={`video-bento__cell video-bento__cell--span-${span}`}
          >
            <VideoPlayer
              src={block.content.url}
              poster={block.content.poster}
              onDimensions={(w, h) => handleDimensions(block.id, w, h)}
            />
            {block.content.caption && (
              <p className="block-video__caption">{block.content.caption}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
