"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "@phosphor-icons/react/dist/ssr";

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
  label?: string;
  /** Shown on the play button, e.g. "2:37". */
  length?: string;
  /** Start playing when the URL hash changes to this id (a click on a link to it). */
  playOnHash?: string;
}

/**
 * Self-hosted video that downloads nothing until someone presses play. Before
 * that it is just the poster with a large play button, so it reads as a video.
 */
export function LazyVideo({ src, poster, className, label, length, playOnHash }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  const start = useCallback(() => {
    if (videoRef.current) void videoRef.current.play().catch(() => {});
    else setActive(true);
  }, []);

  // Once the <video> mounts after a click, play it. The click still counts as
  // the user's gesture, so browsers allow sound.
  useEffect(() => {
    if (active) void videoRef.current?.play().catch(() => {});
  }, [active]);

  // A link elsewhere on the page (the grid list) can start this video. Only
  // hash *changes* count: loading the page with the hash shouldn't autoplay.
  useEffect(() => {
    if (!playOnHash) return;
    const onHash = () => {
      if (window.location.hash === `#${playOnHash}`) start();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [playOnHash, start]);

  return (
    <div className={className}>
      {active ? (
        <video
          ref={videoRef}
          src={src}
          aria-label={label}
          poster={poster}
          controls
          playsInline
          className="h-full w-full rounded-tag object-cover"
        />
      ) : (
        <button
          type="button"
          onClick={start}
          aria-label={label ? `Play: ${label}` : length ? `Play video, ${length}` : "Play video"}
          className="group relative block h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" className="h-full w-full rounded-tag object-cover" />
          <span className="absolute inset-0 flex items-center justify-center rounded-tag bg-black/15 transition-colors group-hover:bg-black/25">
            <span className="flex size-16 items-center justify-center rounded-pill bg-accent text-accent-on shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-105">
              <Play size={22} weight="fill" aria-hidden />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
