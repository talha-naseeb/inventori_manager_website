"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { VIDEO_CHAPTERS } from "@/data/productData";
import { cn } from "@/lib/utils";

export function ProductVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const jumpTo = (seconds: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    vid.play().catch(() => {});
  };

  const requestFullscreen = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.requestFullscreen) {
      vid.requestFullscreen().catch(() => {});
    }
  };

  const activeChapter =
    [...VIDEO_CHAPTERS].reverse().find((ch) => currentTime >= ch.timeSeconds) ?? VIDEO_CHAPTERS[0];

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-2xl dark:border-white/10">
        <div className="relative aspect-video w-full">
          <video
            ref={videoRef}
            src="/videos/inventoriman-showcase.mp4"
            poster="/videos/poster.jpg"
            playsInline
            muted={isMuted}
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 30)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />

          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play 30-second product showcase video"
              className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/25 cursor-pointer"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xl ring-4 ring-white/25 transition-transform hover:scale-105">
                <Play size={30} className="ml-1 fill-current" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        {/* Custom Control Bar */}
        <div className="border-t border-white/10 bg-[#0b0e15] px-4 py-3 text-slate-200 sm:px-6">
          <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-amber-400 transition-[width] duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                {isMuted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              </button>
              <span className="font-mono text-xs text-slate-400">
                {Math.floor(currentTime)}s / {Math.round(duration)}s
              </span>
              <span className="hidden text-xs font-medium text-slate-300 sm:inline">
                {activeChapter.caption}
              </span>
            </div>

            <button
              type="button"
              onClick={requestFullscreen}
              aria-label="Enter fullscreen"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Chapter Jump Pills */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {VIDEO_CHAPTERS.map((chapter) => {
          const active = activeChapter.id === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.timeSeconds)}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer",
                active
                  ? "border-blue-600 bg-blue-600/10 text-blue-700 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111318] dark:text-slate-300 dark:hover:bg-white/5",
              )}
            >
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                0:{String(chapter.timeSeconds).padStart(2, "0")}
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold">{chapter.label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
