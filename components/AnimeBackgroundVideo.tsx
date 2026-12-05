'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export default function AnimeBackgroundVideo() {
  const reducedMotion = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [mountVideo, setMountVideo] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    const schedule = () => {
      if (!cancelled) setMountVideo(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(schedule, { timeout: 2200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timer = window.setTimeout(schedule, 1600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {reducedMotion || videoFailed || !mountVideo ? (
        <Image
          src={PORTFOLIO_DATA.backgroundVideo.poster}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="object-cover opacity-15 saturate-110"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={PORTFOLIO_DATA.backgroundVideo.poster}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover opacity-30 saturate-120"
        >
          <source src={PORTFOLIO_DATA.backgroundVideo.src} type="video/mp4" />
        </video>
      )}

      {/* Calibrated light-canvas veil preserving WCAG >= 4.5:1 dark text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/75 to-white/86" />
    </div>
  );
}
