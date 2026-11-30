'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const HERO_LIKED_KEY = 'izzytech254:hero-liked';
const HERO_LIKED_EVENT = 'izzytech254-hero-liked-change';

function getLikedSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(HERO_LIKED_KEY) === '1';
  } catch {
    return false;
  }
}

function subscribeLiked(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener('storage', callback);
  window.addEventListener(HERO_LIKED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(HERO_LIKED_EVENT, callback);
  };
}

function setLikedStorage(liked: boolean) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HERO_LIKED_KEY, liked ? '1' : '0');
    window.dispatchEvent(new Event(HERO_LIKED_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export default function HeroLikeButton() {
  const reducedMotion = usePrefersReducedMotion();
  const isLiked = useSyncExternalStore(
    subscribeLiked,
    getLikedSnapshot,
    () => false
  );

  const [count, setCount] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/likes', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && typeof data?.count === 'number') {
          setCount(Math.max(0, Math.floor(data.count)));
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  const handleToggleLike = async () => {
    if (isUpdating) return;
    const nextLiked = !isLiked;
    const delta = nextLiked ? 1 : -1;

    setLikedStorage(nextLiked);
    setCount((prev) => Math.max(nextLiked ? 1 : 0, prev + delta));
    setIsUpdating(true);

    try {
      const res = await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: nextLiked ? 'like' : 'unlike' }),
      });
      if (res.ok) {
        const data = (await res.json()) as { count?: unknown };
        if (typeof data.count === 'number') {
          setCount(Math.max(nextLiked ? 1 : 0, Math.floor(data.count)));
        }
      }
    } catch {
      // Optimistic local state remains active
    } finally {
      setIsUpdating(false);
    }
  };

  const displayCount = Math.max(isLiked ? 1 : 0, count);

  return (
    <button
      type="button"
      onClick={handleToggleLike}
      aria-pressed={isLiked}
      aria-label={
        isLiked
          ? `Unlike portfolio (${displayCount} likes)`
          : `Like portfolio (${displayCount} likes)`
      }
      data-cursor="pointer"
      className={`group inline-flex min-h-[44px] items-center gap-2.5 border px-4 py-2.5 font-mono text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
        isLiked
          ? 'border-[#e11d48]/40 bg-rose-50/90 text-slate-900 hover:border-[#e11d48]'
          : 'border-slate-300 bg-white/85 text-slate-800 hover:border-[#2563eb] hover:text-[#2563eb]'
      }`}
    >
      <motion.span
        animate={
          reducedMotion
            ? undefined
            : { scale: isLiked ? [1, 1.32, 1] : 1 }
        }
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center justify-center"
      >
        <Heart
          className={`h-4 w-4 transition-colors duration-200 ${
            isLiked
              ? 'fill-[#e11d48] text-[#e11d48]'
              : 'text-slate-500 group-hover:text-[#e11d48]'
          }`}
          aria-hidden="true"
        />
      </motion.span>
      <span>{isLiked ? 'Liked' : 'Like'}</span>
      <span
        aria-live="polite"
        className={`border-l pl-2.5 tabular-nums ${
          isLiked
            ? 'border-rose-200 text-[#be123c]'
            : 'border-slate-200 text-slate-600'
        }`}
      >
        {displayCount}
      </span>
    </button>
  );
}
