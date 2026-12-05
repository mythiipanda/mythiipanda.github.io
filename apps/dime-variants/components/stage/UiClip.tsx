"use client";

import { useEffect, useRef } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function UiClip({ src, poster, label, className = "", cover = false, anchor = "28%", flat = false, w = 2400, h = 1360, eager = false }: { src?: string; poster: string; label?: string; className?: string; cover?: boolean; anchor?: string; flat?: boolean; zoom?: boolean; w?: number; h?: number; eager?: boolean }) {
  const anchorCls = anchor === "58%" ? "object-[58%_top]" : anchor === "45%" ? "object-[45%_top]" : "object-[28%_top]";
  const loading = eager ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const };
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      void video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.12 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);
  poster = `${BASE}${poster}`;
  if (src) {
    return (
      <div className={`${cover ? "h-full" : "h-[300px] md:h-auto"} overflow-hidden ${flat ? "" : "rounded-xl bg-surface ring-1 ring-inset ring-line shadow-[0_20px_50px_-24px_rgb(0_0_0/0.18)]"} ${className}`}>
        <video
          ref={videoRef}
          className={`block h-full w-full ${cover ? "object-cover object-top" : "object-contain object-center"}`}
          src={`${BASE}${src}`}
          poster={poster}
          width={w}
          height={h}
          muted
          loop
          playsInline
          preload={eager ? "auto" : "metadata"}
          aria-label={label ?? ""}
        />
      </div>
    );
  }
  return (
    <div className={`${cover ? "h-full" : "h-[300px] md:h-auto"} overflow-hidden ${flat ? "" : "rounded-xl bg-surface ring-1 ring-inset ring-line shadow-[0_20px_50px_-24px_rgb(0_0_0/0.18)]"} ${className}`}>
      <img
        className={`block h-full w-full object-cover object-top md:hidden ${cover ? "" : anchorCls}`}
        src={poster}
        alt={label ?? ""}
        width={w}
        height={h}
        decoding="async"
        {...loading}
      />
      <img
        className={`hidden h-full w-full md:block ${cover ? "object-cover object-top" : "md:h-auto md:object-contain md:object-center"}`}
        src={poster}
        alt={label ?? ""}
        width={w}
        height={h}
        decoding="async"
        {...loading}
      />
    </div>
  );
}
