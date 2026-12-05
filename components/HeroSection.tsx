'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import type { FirebaseClientConfig } from '@/lib/firebase-server-config';
import HeroLikeButton from './HeroLikeButton';
import MagneticButton from './MagneticButton';
import ResilientImage from './ResilientImage';

export default function HeroSection({
  firebaseConfig = null,
}: {
  firebaseConfig?: FirebaseClientConfig | null;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const card = stageRef.current.querySelector<HTMLElement>('.hero-secondary-card');
    if (!card) return;

    const xTo = gsap.quickTo(card, 'x', { duration: 0.65, ease: 'power3.out' });
    const yTo = gsap.quickTo(card, 'y', { duration: 0.65, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      xTo(nx * 6);
      yTo(ny * 6);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  const primaryPhoto = PORTFOLIO_DATA.hero.collage[0];
  const secondaryPhoto = PORTFOLIO_DATA.hero.collage[1];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-200/80 bg-transparent pt-[calc(var(--nav-h)+2.5rem)] pb-14 sm:pt-[calc(var(--nav-h)+3.5rem)] sm:pb-20 lg:flex lg:min-h-[calc(100svh-1rem)] lg:items-center lg:py-24"
      aria-labelledby="hero-title"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-[var(--gutter)] lg:grid-cols-12 lg:gap-14">
        {/* Left Column — Editorial Value Proposition + Explicit Next Step CTA */}
        <div className="flex flex-col gap-6 sm:gap-7 lg:col-span-6">
          <p className="font-mono text-xs font-medium tracking-wide text-[#2563eb]">
            {PORTFOLIO_DATA.hero.kicker}
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(42px,6vw,96px)] font-extrabold tracking-[-0.025em] leading-[0.98] text-slate-900 [text-wrap:balance]"
          >
            {PORTFOLIO_DATA.hero.headlineLines.map((line, lineIdx) => {
              const words = line.split(' ');
              return (
                <span key={`${line}-${lineIdx}`} className="block">
                  {words.map((word, wordIdx) => {
                    const isAccent = word === PORTFOLIO_DATA.hero.accentWord;
                    return (
                      <span
                        key={`${word}-${wordIdx}`}
                        className="relative mr-[0.22em] inline-block"
                      >
                        <span
                          className={
                            isAccent
                              ? 'bg-gradient-to-r from-[#2563eb] to-[#059669] bg-clip-text text-transparent'
                              : undefined
                          }
                        >
                          {word}
                        </span>
                        {isAccent ? (
                          <svg
                            viewBox="0 0 220 20"
                            fill="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full sm:h-3.5"
                          >
                            <defs>
                              <linearGradient
                                id="heroStrokeGrad"
                                x1="0"
                                y1="0"
                                x2="220"
                                y2="0"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop offset="0%" stopColor="#2563eb" />
                                <stop offset="100%" stopColor="#10b981" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M3 14 C 55 4, 155 4, 217 12"
                              stroke="url(#heroStrokeGrad)"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : null}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h1>

          <div className="space-y-3 max-w-xl">
            <p className="text-base sm:text-lg leading-relaxed text-slate-700">
              {PORTFOLIO_DATA.hero.subcopy}
            </p>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900">
              {PORTFOLIO_DATA.hero.nextStepGuidance}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5 pt-1">
            <MagneticButton
              label={PORTFOLIO_DATA.hero.primaryCta.label}
              hoverLabel={PORTFOLIO_DATA.hero.primaryCta.hoverLabel}
              href={PORTFOLIO_DATA.hero.primaryCta.href}
              variant="primary"
            />
            <MagneticButton
              label={PORTFOLIO_DATA.hero.secondaryCta.label}
              hoverLabel={PORTFOLIO_DATA.hero.secondaryCta.hoverLabel}
              href={PORTFOLIO_DATA.hero.secondaryCta.href}
              variant="outline"
            />
            <HeroLikeButton firebaseConfig={firebaseConfig} />
          </div>

          <nav
            aria-label="Quick sections"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-slate-600"
          >
            <Link
              href="/about"
              className="border-b border-transparent hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
            >
              About &amp; Stack
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <Link
              href="/projects"
              className="border-b border-transparent hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
            >
              Featured Projects
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <Link
              href="/events"
              className="border-b border-transparent hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
            >
              Events &amp; 3D Gallery
            </Link>
          </nav>
        </div>

        {/* Right Column — Crisp High-Resolution Portrait Showcase (No Corner Crowding) */}
        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-[540px] lg:ml-auto"
        >
          {primaryPhoto ? (
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 shadow-sm">
              <ResilientImage
                src={primaryPhoto.src}
                alt={primaryPhoto.alt}
                title={primaryPhoto.caption}
                loading="eager"
                quality={95}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 520px, 540px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent"
              />
              <p className="pointer-events-none absolute bottom-4 left-5 right-5 font-mono text-xs font-medium text-white">
                {primaryPhoto.caption}
              </p>
            </div>
          ) : null}

          {secondaryPhoto ? (
            <div className="hero-secondary-card mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 w-full sm:w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-md will-change-transform">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
                <ResilientImage
                  src={secondaryPhoto.src}
                  alt={secondaryPhoto.alt}
                  title={secondaryPhoto.caption}
                  loading="eager"
                  quality={90}
                  sizes="(max-width: 640px) 90vw, 210px"
                  className="object-cover object-center"
                />
              </div>
              <p className="px-1 pt-1.5 pb-0.5 font-mono text-[11px] font-medium text-slate-700 truncate">
                {secondaryPhoto.caption}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
