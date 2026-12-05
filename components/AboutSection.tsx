'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import MaskedHeading from './MaskedHeading';

export default function AboutSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-transparent py-20 sm:py-28 px-5 sm:px-6 md:px-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4 space-y-4">
          <p className="font-mono text-xs font-medium tracking-wider text-[#2563eb]">
            {PORTFOLIO_DATA.about.sectionLabel}
          </p>
          <MaskedHeading
            lines={PORTFOLIO_DATA.about.headingLines}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.1]"
          />
          <p className="font-mono text-xs text-slate-600 pt-1">
            {PORTFOLIO_DATA.profile.degree} · {PORTFOLIO_DATA.profile.location}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <p className="text-lg sm:text-2xl font-medium leading-relaxed text-slate-900">
            {PORTFOLIO_DATA.about.lead}
          </p>

          <ul className="space-y-3 border-t border-slate-200 pt-6">
            {PORTFOLIO_DATA.about.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-base leading-relaxed text-slate-700"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 font-mono text-sm font-bold text-[#059669]"
                >
                  —
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-6 pt-2 font-mono text-xs font-medium">
            {!isStandalonePage ? (
              <Link
                href="/about"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-[#2563eb] hover:text-[#059669] transition-colors"
              >
                <span>Read full background &amp; skills</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            <Link
              href="/projects"
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#2563eb] transition-colors"
            >
              <span>Browse featured projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/events"
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#2563eb] transition-colors"
            >
              <span>Explore community events</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
