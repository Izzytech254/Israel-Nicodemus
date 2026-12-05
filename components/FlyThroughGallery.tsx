'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Eye, Layers, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA, type EventItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import ResilientImage from './ResilientImage';
import type { GallerySlide } from './GalleryScene3D';

const GalleryScene3D = dynamic(() => import('./GalleryScene3D'), {
  ssr: false,
});

const VIDEO_EXT_RE = /\.(mp4|webm|mov)(\?.*)?$/i;

interface FlyThroughGalleryProps {
  onSelectEvent: (event: EventItem, initialPhotoIndex?: number) => void;
  isStandalonePage?: boolean;
}

interface GlProbeResult {
  supported: boolean;
  isSoftwareGl: boolean;
}

const SERVER_GL_PROBE: GlProbeResult = { supported: false, isSoftwareGl: false };
let cachedGlProbe: GlProbeResult | null = null;

function getClientGlProbe(): GlProbeResult {
  if (typeof document === 'undefined') return SERVER_GL_PROBE;
  if (cachedGlProbe) return cachedGlProbe;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedGlProbe = { supported: false, isSoftwareGl: true };
      return cachedGlProbe;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      gpu
    );
    cachedGlProbe = { supported: true, isSoftwareGl };
    return cachedGlProbe;
  } catch {
    cachedGlProbe = { supported: false, isSoftwareGl: true };
    return cachedGlProbe;
  }
}

export default function FlyThroughGallery({
  onSelectEvent,
  isStandalonePage = false,
}: FlyThroughGalleryProps) {
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [hoveredSlide, setHoveredSlide] = useState<GallerySlide | null>(null);
  const [depthPercent, setDepthPercent] = useState(0);
  const [force2D, setForce2D] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);

  const isMobileViewport = useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia('(max-width: 767px)');
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.innerWidth < 768,
    () => false
  );

  const glInfo = useSyncExternalStore(
    () => () => undefined,
    () => getClientGlProbe(),
    () => SERVER_GL_PROBE
  );

  const gallerySlides = useMemo<GallerySlide[]>(() => {
    const slides: GallerySlide[] = [];
    for (const evt of PORTFOLIO_DATA.events) {
      if (evt.video) {
        slides.push({
          slideId: `${evt.id}-primary`,
          event: evt,
          imageSrc: evt.coverImage,
          mediaSrc: evt.video,
          photoIndex: 0,
          totalInEvent: Math.max(1, evt.photos.length),
        });
        continue;
      }

      const imageEntries = evt.photos
        .map((src, idx) => ({ src, idx }))
        .filter(({ src }) => !VIDEO_EXT_RE.test(src));

      if (imageEntries.length === 0) {
        slides.push({
          slideId: `${evt.id}-cover`,
          event: evt,
          imageSrc: evt.coverImage,
          mediaSrc: evt.coverImage,
          photoIndex: 0,
          totalInEvent: Math.max(1, evt.photos.length),
        });
        continue;
      }

      for (const { src, idx } of imageEntries) {
        slides.push({
          slideId: `${evt.id}-photo-${idx}`,
          event: evt,
          imageSrc: src,
          mediaSrc: src,
          photoIndex: idx,
          totalInEvent: evt.photos.length,
        });
      }
    }
    return slides;
  }, []);

  const totalPhotos = useMemo(
    () =>
      PORTFOLIO_DATA.events.reduce(
        (sum, evt) => sum + Math.max(1, evt.photos.length),
        0
      ),
    []
  );

  const use2DFallback =
    force2D || reducedMotion || isMobileViewport || !glInfo.supported;

  useEffect(() => {
    if (use2DFallback) return;
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, [use2DFallback]);

  useEffect(() => {
    if (use2DFallback) return;
    const track = trackRef.current;
    if (!track) return;

    const updateProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      scrollProgressRef.current = clamped;
      setDepthPercent(Math.round(clamped * 100));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [use2DFallback]);

  if (use2DFallback) {
    return (
      <section
        id="gallery"
        className="border-b border-slate-200/80 py-20 sm:py-24 bg-white/35"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
                03 · Event Archive
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
                Field &amp; Community Gallery
              </h2>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                {PORTFOLIO_DATA.events.length} events · {totalPhotos} photos
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 self-start sm:self-auto">
              {!isStandalonePage ? (
                <Link
                  href="/events"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-1.5 border-b border-slate-300 pb-1 font-mono text-xs text-[#2563eb] hover:border-[#059669] hover:text-[#059669] transition-colors"
                >
                  <span>Full Events Archive</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}

              {glInfo.supported && !reducedMotion && !isMobileViewport ? (
                <button
                  type="button"
                  onClick={() => setForce2D(false)}
                  className="inline-flex items-center gap-2 border-b border-slate-300 pb-1 font-mono text-xs text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Switch to 3D Fly-Through</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* 2D Horizontal Scroll Fallback */}
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {gallerySlides.map((slide, idx) => (
              <button
                key={slide.slideId}
                type="button"
                onClick={() => onSelectEvent(slide.event, slide.photoIndex)}
                data-cursor="view"
                className="group relative flex w-[82vw] max-w-[360px] sm:w-96 sm:max-w-none shrink-0 snap-start flex-col text-left cursor-pointer"
              >
                <div className="relative h-60 sm:h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={slide.mediaSrc}
                    alt={`${slide.event.title} photo ${slide.photoIndex + 1}`}
                    title={slide.event.title}
                    sizes="(max-width: 640px) 84vw, 384px"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5 pt-4 border-t border-slate-200 mt-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="text-[#059669] font-medium">
                      {String(idx + 1).padStart(2, '0')} · {slide.event.category}
                    </span>
                    <span>
                      {slide.totalInEvent > 1
                        ? `${slide.photoIndex + 1}/${slide.totalInEvent}`
                        : slide.event.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">
                    {slide.event.title}
                  </h3>
                  <p className="font-mono text-xs text-slate-500">{slide.event.place}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="gallery"
      ref={trackRef}
      className="relative h-[320vh] border-b border-slate-200/80 bg-transparent"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* WebGL Scene (lazy-mounted when near viewport) */}
        <div
          data-cursor={hoveredSlide ? 'view' : undefined}
          className="absolute inset-0"
        >
          {nearViewport ? (
            <GalleryScene3D
              slides={gallerySlides}
              scrollProgressRef={scrollProgressRef}
              hoveredId={hoveredSlide?.slideId ?? null}
              onHoverSlide={setHoveredSlide}
              onSelectSlide={(slide) => onSelectEvent(slide.event, slide.photoIndex)}
              isSoftwareGl={glInfo.isSoftwareGl}
            />
          ) : null}
        </div>

        {/* Top Editorial HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 z-20 mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-4 px-5 sm:px-6 md:px-10">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#2563eb] font-medium">
              03 · 3D Event Archive
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">
              Fly-Through Gallery
            </p>
            <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
              {PORTFOLIO_DATA.events.length} events · {totalPhotos} photos · Depth{' '}
              <span className="text-[#059669] font-medium">
                {String(depthPercent).padStart(3, '0')}%
              </span>
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-4">
            {!isStandalonePage ? (
              <Link
                href="/events"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 border-b border-slate-300 pb-1 font-mono text-xs text-[#2563eb] hover:border-[#059669] hover:text-[#059669] transition-colors"
              >
                <span>Open Events Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setForce2D(true)}
              className="inline-flex items-center gap-2 border-b border-slate-300 pb-1 font-mono text-xs text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2D Grid View</span>
            </button>
          </div>
        </div>

        {/* Unboxed Hovered Event Caption */}
        {hoveredSlide ? (
          <div className="pointer-events-none absolute bottom-14 left-1/2 z-20 w-[min(92vw,460px)] -translate-x-1/2 border-t border-slate-300 bg-white/95 pt-3 pb-1 text-center">
            <div className="flex items-center justify-center gap-4 font-mono text-[11px] text-[#2563eb] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {hoveredSlide.event.place}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#059669]">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {hoveredSlide.totalInEvent > 1
                  ? `${hoveredSlide.photoIndex + 1} / ${hoveredSlide.totalInEvent}`
                  : hoveredSlide.event.date}
              </span>
            </div>
            <p className="mt-1 font-display text-base font-bold text-slate-900">
              {hoveredSlide.event.title}
            </p>
          </div>
        ) : null}

        {/* Bottom Hint */}
        <p className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 font-mono text-[11px] text-slate-500 whitespace-nowrap">
          Scroll to fly through · move to look around · click to open
        </p>
      </div>
    </section>
  );
}
