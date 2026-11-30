'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';
import ResilientImage from './ResilientImage';

export default function JourneySection() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    const lineFill = lineFillRef.current;
    if (!container || !lineFill || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Self-drawing vertical timeline line
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        }
      );

      // Vertical reveal + subtle photo parallax (keeps timeline dots locked to center spine)
      const items = container.querySelectorAll<HTMLElement>('.journey-item');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );

        const img = item.querySelector<HTMLElement>('.journey-img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      className="relative overflow-x-clip border-b border-slate-200/80 py-20 sm:py-28 lg:py-32 px-5 sm:px-6 md:px-10 bg-white/45 scroll-mt-[var(--nav-h)]"
    >
      <div className="mx-auto max-w-7xl space-y-14 sm:space-y-16">
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
            {PORTFOLIO_DATA.journey.sectionLabel}
          </p>
          <MaskedHeading
            lines={PORTFOLIO_DATA.journey.headingLines}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
          />
        </div>

        <div ref={containerRef} className="relative">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-slate-200"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#2563eb] to-[#10b981] will-change-transform"
              style={reducedMotion ? { transform: 'scaleY(1)' } : undefined}
            />
          </div>

          <div className="space-y-14 sm:space-y-20 lg:space-y-24">
            {PORTFOLIO_DATA.journey.milestones.map((ms, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={ms.id}
                  className="journey-item relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 sm:gap-8 md:gap-14 lg:gap-16 pl-9 sm:pl-10 md:pl-0"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-3 md:left-1/2 top-2 md:top-1/2 h-3 w-3 -translate-x-1/2 md:-translate-y-1/2 rounded-full border-2 border-[#2563eb] bg-white z-10"
                  />

                  {/* Text Block */}
                  <div
                    className={`min-w-0 space-y-3 ${
                      isLeft ? 'md:text-right md:pr-8 lg:pr-10' : 'md:order-2 md:pl-8 lg:pl-10'
                    }`}
                  >
                    <p className="font-mono text-xs font-medium text-[#059669]">
                      {ms.period} · {ms.tag}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {ms.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-500">{ms.subtitle}</p>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      {ms.description}
                    </p>
                  </div>

                  {/* Borderless Parallax Image */}
                  <div
                    className={`min-w-0 ${
                      isLeft ? 'md:pl-8 lg:pl-10' : 'md:order-1 md:pr-8 lg:pr-10'
                    }`}
                  >
                    <div
                      data-cursor="view"
                      className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden bg-slate-100/70"
                    >
                      <div className="journey-img h-[112%] w-full -mt-[6%] will-change-transform">
                        <ResilientImage
                          src={ms.image}
                          alt={ms.title}
                          title={ms.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
