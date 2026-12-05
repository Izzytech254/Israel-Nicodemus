'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import ResilientImage from './ResilientImage';
import SocialLogo from './SocialLogo';

export default function ContactSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const footerNameRef = useRef<HTMLDivElement>(null);
  const setupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (setupRef.current) {
        gsap.fromTo(
          setupRef.current,
          { y: 24, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: setupRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (socialsRef.current) {
        const links = socialsRef.current.querySelectorAll('.social-stagger');
        gsap.fromTo(
          links,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: socialsRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      if (footerNameRef.current) {
        const chars = footerNameRef.current.querySelectorAll('.footer-char');
        gsap.fromTo(
          chars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.03,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: footerNameRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const letters = PORTFOLIO_DATA.contact.footerWordmark.split('');

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-white/60 pt-20 sm:pt-28 pb-10 px-5 sm:px-6 md:px-10"
    >
      <div className="relative z-10 mx-auto max-w-7xl space-y-14 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
              {PORTFOLIO_DATA.contact.sectionLabel}
            </p>

            <h2 className="font-display text-4xl sm:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-slate-900 leading-[0.98] [text-wrap:balance]">
              {PORTFOLIO_DATA.contact.headline}
            </h2>

            <p className="max-w-xl text-base sm:text-lg text-slate-700 leading-relaxed">
              {PORTFOLIO_DATA.contact.subcopy}
            </p>

            <div className="pt-2">
              <MagneticButton
                label={PORTFOLIO_DATA.contact.ctaLabel}
                hoverLabel="Send an Email"
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                variant="primary"
              />
            </div>
          </div>

          {/* Crisp Workspace Showcase */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <div
              ref={setupRef}
              data-cursor="view"
              className="group relative w-full max-w-md select-none will-change-transform"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={PORTFOLIO_DATA.contact.setupImage}
                  alt={PORTFOLIO_DATA.contact.setupAlt}
                  title={PORTFOLIO_DATA.contact.setupCaption}
                  sizes="(max-width: 1024px) 92vw, 448px"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#059669] lg:text-right">
                {PORTFOLIO_DATA.contact.setupCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Internal Site Directory (SEO & Visitor Navigation) */}
        <nav
          aria-label="Footer portfolio navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8 font-mono text-xs text-slate-600"
        >
          <span className="font-semibold text-slate-900">Portfolio Pages</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/" className="hover:text-[#2563eb] transition-colors">
              Overview Home
            </Link>
            <Link href="/about" className="hover:text-[#2563eb] transition-colors">
              About &amp; Technical Stack
            </Link>
            <Link href="/projects" className="hover:text-[#2563eb] transition-colors">
              GitHub Software Projects
            </Link>
            <Link href="/events" className="hover:text-[#2563eb] transition-colors">
              Events &amp; 3D Gallery
            </Link>
            <a href="/llms.txt" className="hover:text-[#2563eb] transition-colors">
              AI Summary (llms.txt)
            </a>
          </div>
        </nav>

        {/* Staggered Magnetic Social Links (Icons & Names) */}
        <div
          ref={socialsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200"
        >
          {PORTFOLIO_DATA.profile.socials.map((soc) => (
            <a
              key={soc.label}
              href={soc.url}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label={`${soc.label} — ${PORTFOLIO_DATA.profile.name}`}
              data-cursor="pointer"
              className="social-stagger group flex min-w-0 items-center justify-between gap-3 border-b border-slate-200 py-5 sm:px-5 lg:border-r lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(4n+1)]:pl-0 transition-colors"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <SocialLogo label={soc.label} />
                <p className="relative truncate font-display text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">
                  <span>{soc.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#059669] transition-transform duration-300 group-hover:scale-x-100"
                  />
                </p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#2563eb]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {/* Letter-by-letter Giant Footer Name */}
        <div className="space-y-6 pt-4">
          <div
            ref={footerNameRef}
            aria-label={PORTFOLIO_DATA.contact.footerWordmark}
            className="overflow-hidden font-display text-[clamp(1.1rem,6.4vw,5.5rem)] font-extrabold tracking-tighter leading-none text-slate-900 select-none whitespace-nowrap"
          >
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="footer-char inline-block will-change-transform"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-slate-600">
            <p>
              © 2026 {PORTFOLIO_DATA.profile.name} · {PORTFOLIO_DATA.profile.role} ·{' '}
              {PORTFOLIO_DATA.profile.location}
            </p>
            <p className="text-[#059669] font-medium">
              {PORTFOLIO_DATA.profile.availability}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
