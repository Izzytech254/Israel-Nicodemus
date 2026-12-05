'use client';

import { useEffect, useRef, useState } from 'react';
import { Music2, Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

interface AmbientAudioPlayerProps {
  pauseForMedia?: boolean;
}

export default function AmbientAudioPlayer({
  pauseForMedia = false,
}: AmbientAudioPlayerProps) {
  const reducedMotion = usePrefersReducedMotion();
  const audioRef = useRef<HTMLAudioElement>(null);
  const userMutedRef = useRef(false);
  const resumeAfterMediaRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [audioReady, setAudioReady] = useState(false);

  // Defer audio source attachment briefly so initial LCP/FCP bandwidth stays focused on critical assets
  useEffect(() => {
    const timer = window.setTimeout(() => setAudioReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  // Start automatic playback once ready and unlock on first gesture if browser restricts autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioReady || pauseForMedia || hasError) return;

    let cleanedUp = false;
    let listenersAttached = false;

    const removeGestureListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
    };

    const tryStartPlayback = () => {
      if (cleanedUp) return Promise.resolve(false);
      audio.volume = 0.45;
      audio.muted = userMutedRef.current;
      return audio
        .play()
        .then(() => true)
        .catch(() => false);
    };

    const handleFirstGesture = (e: Event) => {
      if (
        e.target instanceof Element &&
        e.target.closest('[data-audio-control]')
      ) {
        return;
      }
      if (cleanedUp) {
        removeGestureListeners();
        return;
      }
      void tryStartPlayback().then((started) => {
        if (started) {
          removeGestureListeners();
        }
      });
    };

    void tryStartPlayback().then((started) => {
      if (cleanedUp || started) return;
      listenersAttached = true;
      window.addEventListener('pointerdown', handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener('touchstart', handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener('keydown', handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener('click', handleFirstGesture, {
        capture: true,
        passive: true,
      });
    });

    return () => {
      cleanedUp = true;
      removeGestureListeners();
    };
  }, [audioReady, pauseForMedia, hasError]);

  // Pause background sax smoothly while an event video is open in the lightbox
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioReady) return;

    if (pauseForMedia) {
      if (!audio.paused) {
        resumeAfterMediaRef.current = true;
        audio.pause();
      }
      return;
    }

    if (resumeAfterMediaRef.current) {
      resumeAfterMediaRef.current = false;
      audio.volume = 0.45;
      audio.muted = userMutedRef.current;
      void audio.play().catch(() => undefined);
    }
  }, [audioReady, pauseForMedia]);

  const toggleMute = () => {
    setAudioReady(true);
    const nextMuted = !isMuted;
    userMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = nextMuted;
    if (audio.paused && !pauseForMedia) {
      audio.volume = 0.45;
      void audio.play().catch(() => undefined);
    }
  };

  if (hasError) return null;

  return (
    <div
      aria-label="Background music mute control"
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex items-center gap-2.5 border border-slate-200/90 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={audioReady ? PORTFOLIO_DATA.backgroundAudio.src : undefined}
        autoPlay={audioReady}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      />

      <div className="min-w-0 max-w-[140px] sm:max-w-[190px] leading-tight">
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#2563eb]">
          <Music2 className="h-3 w-3 shrink-0 text-[#059669]" aria-hidden="true" />
          <span className="truncate">
            {isMuted ? 'Muted' : PORTFOLIO_DATA.backgroundAudio.genre}
          </span>
          {isPlaying && !isMuted && !reducedMotion ? (
            <span aria-hidden="true" className="ml-0.5 inline-flex items-end gap-[2px] h-2.5">
              <span className="w-[2px] h-2.5 bg-[#059669] animate-pulse" />
              <span className="w-[2px] h-1.5 bg-[#2563eb] animate-pulse [animation-delay:150ms]" />
              <span className="w-[2px] h-2 bg-[#059669] animate-pulse [animation-delay:300ms]" />
            </span>
          ) : null}
        </div>
        <p className="truncate font-display text-xs font-bold text-slate-900">
          {PORTFOLIO_DATA.backgroundAudio.title}
        </p>
      </div>

      <button
        type="button"
        data-audio-control="mute"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute saxophone audio' : 'Mute saxophone audio'}
        aria-pressed={isMuted}
        title={isMuted ? 'Unmute audio' : 'Mute audio'}
        data-cursor="pointer"
        className={`inline-flex h-8 shrink-0 items-center gap-1.5 px-2.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
          isMuted
            ? 'bg-slate-100 text-slate-700 hover:text-[#059669]'
            : 'bg-[#2563eb] text-white hover:bg-[#059669]'
        }`}
      >
        {isMuted ? (
          <>
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unmute</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mute</span>
          </>
        )}
      </button>
    </div>
  );
}
