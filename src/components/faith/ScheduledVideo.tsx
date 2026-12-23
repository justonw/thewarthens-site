"use client";

import Image from "next/image";
import { useCallback, useSyncExternalStore } from "react";
import YouTubeFacade from "@/components/YouTubeFacade";

// A video that is uploaded but scheduled: until its publish time we show the cover and say when it arrives, so nobody
// presses play on a video YouTube is still holding back. After that it is the normal player, with no new deploy.
export default function ScheduledVideo({
  videoId,
  title,
  poster,
  alt,
  goesLive,
  notice,
}: {
  videoId: string;
  title: string;
  poster: string;
  alt: string;
  goesLive: string;
  notice: string;
}) {
  const at = Date.parse(goesLive);
  const subscribe = useCallback(
    (changed: () => void) => {
      const wait = at - Date.now();
      if (wait <= 0 || wait > 2_000_000_000) return () => {};
      const timer = window.setTimeout(changed, wait + 1000);
      return () => window.clearTimeout(timer);
    },
    [at],
  );
  const early = useSyncExternalStore(subscribe, () => Date.now() < at, () => false);

  if (!early) {
    return (
      <div className="aspect-video">
        <YouTubeFacade videoId={videoId} title={title} poster={poster} alt={alt} />
      </div>
    );
  }

  return (
    <>
      <Image src={poster} alt={alt} width={1280} height={720} priority className="h-auto w-full" />
      <figcaption className="bg-sol-card px-5 py-3 text-center text-sm font-semibold text-sol-ink">{notice}</figcaption>
    </>
  );
}
