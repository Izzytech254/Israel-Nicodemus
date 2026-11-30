'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';

export default function CompetitionsSection() {
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [stickyConfig, setStickyConfig] = useState<{
    enabled: boolean;
    stageHeight: number;
    scrollExtent: number;
    navHeight: number;
  }>({
    enabled: false,
    stageHeight: 0,
    scrollExtent: 0,
    navHeight: 76,
  });

  const measureLayout = useCallback(() => {
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!frame || !track) return;

    const isDesktop = window.innerWidth >= 768;
    const navH =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 76;

    const frameHeight = frame.offsetHeight;
    const scrollExtent = Math.max(0, track.scrollWidth - track.clientWidth + 40);
    const fitsViewport = frameHeight > 0 && frameHeight <= window.innerHeight - navH + 12;

    if (!isDesktop || reducedMotion || scrollExtent <= 24 || !fitsViewport) {
      track.style.transform = '';
      setStickyConfig({
        enabled: false,
        stageHeight: 0,
        scrollExtent: 0,
        navHeight: navH,
      });
      return;
    }

    setStickyConfig({
      enabled: true,
      stageHeight: frameHeight + scrollExtent,
      scrollExtent,
      navHeight: navH,
    });
  }, [reducedMotion]);

  useEffect(() => {
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!frame || !track) return;

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measureLayout())
        : null;
    ro?.observe(frame);
    ro?.observe(track);
    window.addEventListener('resize', measureLayout, { passive: true });

    const rafId = requestAnimationFrame(measureLayout);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', measureLayout);
    };
  }, [measureLayout]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    if (!stickyConfig.enabled || stickyConfig.scrollExtent <= 0) {
      track.style.transform = '';
      return;
    }

    const updateTrackPosition = () => {
      const rect = stage.getBoundingClientRect();
      const offset = stickyConfig.navHeight - rect.top;
      const progress = Math.min(
        1,
        Math.max(0, offset / stickyConfig.scrollExtent)
      );
      const translateX = -progress * stickyConfig.scrollExtent;
      track.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0)`;
    };

    window.addEventListener('scroll', updateTrackPosition, { passive: true });
    updateTrackPosition();
    return () => {
      window.removeEventListener('scroll', updateTrackPosition);
    };
  }, [stickyConfig]);

  const scrollTrackBy = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    if (stickyConfig.enabled && stageRef.current) {
      const delta = direction * 380;
      window.scrollBy({ top: delta, behavior: 'smooth' });
      return;
    }
    track.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="competitions"
      className="relative z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur-[2px] scroll-mt-[var(--nav-h)]"
    >
      <div
        ref={stageRef}
        style={
          stickyConfig.enabled && stickyConfig.stageHeight > 0
            ? { height: `${stickyConfig.stageHeight}px` }
            : undefined
        }
      >
        <div
          ref={frameRef}
          className={`${
            stickyConfig.enabled ? 'md:sticky md:top-[var(--nav-h)]' : ''
          } overflow-hidden py-16 sm:py-20 md:py-14`}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
                {PORTFOLIO_DATA.competitions.sectionLabel}
              </p>
              <MaskedHeading
                lines={PORTFOLIO_DATA.competitions.headingLines}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
              <p className="font-mono text-xs text-slate-500">
                {stickyConfig.enabled
                  ? 'Scroll down to pan through Zindi, Kaggle & hackathon records'
                  : 'Swipe or use arrows to browse Zindi, Kaggle & hackathon records'}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrackBy(-1)}
                  aria-label="Previous competition record"
                  className="inline-flex h-9 w-9 items-center justify-center border border-slate-200 bg-white text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrackBy(1)}
                  aria-label="Next competition record"
                  className="inline-flex h-9 w-9 items-center justify-center border border-slate-200 bg-white text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Editorial Track — Unboxed Columns */}
          <div className="mx-auto max-w-[1440px]">
            <div
              ref={trackRef}
              className={`flex gap-6 sm:gap-8 px-5 sm:px-6 md:px-10 border-t border-slate-200 pt-8 sm:pt-10 will-change-transform ${
                stickyConfig.enabled
                  ? 'overflow-visible'
                  : 'overflow-x-auto snap-x snap-mandatory no-scrollbar'
              }`}
            >
              {PORTFOLIO_DATA.competitions.items.map((comp, idx) => (
                <article
                  key={comp.id}
                  className="flex w-[84vw] max-w-[380px] sm:w-[390px] sm:max-w-none shrink-0 snap-start flex-col justify-between border-l border-slate-200 pl-6 sm:pl-7 pr-2 first:border-l-0 first:pl-0"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 font-medium text-[#2563eb]">
                        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                        {comp.platform} · {comp.year}
                      </span>
                      <span className="tabular-nums text-slate-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-xs text-slate-500">{comp.domain}</p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                        {comp.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {comp.summary}
                    </p>
                  </div>

                  <div className="mt-7 space-y-3.5 border-t border-slate-100 pt-4">
                    <div className="flex items-baseline justify-between gap-2 font-mono">
                      <span className="text-base sm:text-lg font-bold text-[#059669] tabular-nums">
                        {comp.rank}
                      </span>
                      <span className="text-xs text-slate-600 tabular-nums text-right">
                        {comp.metric}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        {comp.stack.join(' · ')}
                      </p>
                      {comp.url.startsWith('http') ? (
                        <a
                          href={comp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${comp.title} on ${comp.platform}`}
                          data-cursor="pointer"
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-slate-900 hover:text-[#2563eb] transition-colors"
                        >
                          <span>Platform</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="shrink-0 font-mono text-xs text-slate-400">
                          {comp.url}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
