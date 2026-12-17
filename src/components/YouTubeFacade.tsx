"use client";

import Image from "next/image";
import { useState } from "react";

// Shows our own thumbnail as the video's cover and loads YouTube only when someone presses play. That keeps the page
// fast, and it still works without JavaScript: the cover is a normal link that opens the video on YouTube.
export default function YouTubeFacade({
  videoId,
  title,
  poster,
  alt,
  start = 0,
}: {
  videoId: string;
  title: string;
  poster: string;
  alt: string;
  start?: number;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <a
      href={`https://www.youtube.com/watch?v=${videoId}${start ? `&t=${start}s` : ""}`}
      onClick={(e) => {
        e.preventDefault();
        setPlaying(true);
      }}
      aria-label={`Play the video: ${title}`}
      className="group relative block h-full w-full"
    >
      <Image src={poster} alt={alt} fill priority sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
      <span aria-hidden className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
      <span aria-hidden className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 shadow-xl shadow-black/40 transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-[#0b0d22] sm:h-9 sm:w-9" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
