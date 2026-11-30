'use client';

import { useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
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
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const resumeAfterMediaRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Attempt automatic playback on mount and unlock immediately on first user interaction if blocked
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || pauseForMedia || hasError) return;

    let cleanedUp = false;
    let listenersAttached = false;

    const removeGestureListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    const tryStartPlayback = () => {
      if (cleanedUp || userPausedRef.current) return Promise.resolve(false);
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
      if (cleanedUp || userPausedRef.current) {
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
      if (cleanedUp || started || userPausedRef.current) return;
      setNeedsGesture(true);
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
    });

    return () => {
      cleanedUp = true;
      removeGestureListeners();
    };
  }, [pauseForMedia, hasError]);

  // Pause background sax smoothly when viewing a video in the event lightbox
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (pauseForMedia) {
      if (!audio.paused) {
        resumeAfterMediaRef.current = true;
        audio.pause();
      }
      return;
    }

    if (resumeAfterMediaRef.current && !userPausedRef.current) {
      resumeAfterMediaRef.current = false;
      audio.volume = 0.45;
      audio.muted = userMutedRef.current;
      void audio.play().catch(() => undefined);
    }
  }, [pauseForMedia]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio.volume = 0.45;
      audio.muted = userMutedRef.current;
      try {
        await audio.play();
      } catch {
        setNeedsGesture(true);
      }
    } else {
      userPausedRef.current = true;
      resumeAfterMediaRef.current = false;
      audio.pause();
    }
  };

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !isMuted;
    userMutedRef.current = nextMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);

    // If unmuting before playback has started, start playback immediately
    if (!nextMuted && audio.paused && !userPausedRef.current) {
      audio.volume = 0.45;
      try {
        await audio.play();
      } catch {
        setNeedsGesture(true);
      }
    }
  };

  if (hasError) return null;

  return (
    <div
      aria-label="Portfolio background audio player"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2.5 border border-slate-200/90 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={PORTFOLIO_DATA.backgroundAudio.src}
        autoPlay
        loop
        preload="auto"
        onPlay={() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      />

      <button
        type="button"
        data-audio-control="play"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause saxophone instrumental' : 'Play saxophone instrumental'}
        aria-pressed={isPlaying}
        data-cursor="pointer"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#2563eb] text-white transition-colors hover:bg-[#059669] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
        )}
      </button>

      <div className="min-w-0 max-w-[165px] sm:max-w-[200px] leading-tight">
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#2563eb] uppercase">
          <Music2 className="h-3 w-3 shrink-0 text-[#059669]" aria-hidden="true" />
          <span className="truncate">
            {needsGesture && !isPlaying
              ? 'Tap to start sax'
              : isMuted
                ? 'Muted'
                : PORTFOLIO_DATA.backgroundAudio.genre}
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
        aria-label={isMuted ? 'Unmute saxophone instrumental' : 'Mute saxophone instrumental'}
        aria-pressed={isMuted}
        title={isMuted ? 'Unmute audio' : 'Mute audio'}
        data-cursor="pointer"
        className={`inline-flex h-8 shrink-0 items-center gap-1.5 px-2 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
          isMuted
            ? 'bg-slate-100 text-slate-700 hover:text-[#059669]'
            : 'text-slate-600 hover:text-[#2563eb]'
        }`}
      >
        {isMuted ? (
          <>
            <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span className="hidden sm:inline">Unmute</span>
          </>
        ) : (
          <>
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Mute</span>
          </>
        )}
      </button>
    </div>
  );
}
