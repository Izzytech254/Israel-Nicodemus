'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA, type EventItem } from '@/data/portfolio';
import EventLightbox from './EventLightbox';
import FlyThroughGallery from './FlyThroughGallery';
import JourneySection from './JourneySection';
import ResilientImage from './ResilientImage';
import SubpageShell from './SubpageShell';

export default function EventsShowcase() {
  const [activeSelection, setActiveSelection] = useState<{
    event: EventItem;
    initialPhotoIndex: number;
  } | null>(null);

  const handleSelectEvent = useCallback((event: EventItem, initialPhotoIndex = 0) => {
    setActiveSelection({ event, initialPhotoIndex });
  }, []);

  return (
    <SubpageShell
      isModalOpen={Boolean(activeSelection)}
      pauseForMedia={Boolean(activeSelection?.event.video)}
    >
      <section className="border-b border-slate-200/80 bg-white/55 py-14 sm:py-20 px-5 sm:px-6 md:px-10">
        <div className="mx-auto max-w-7xl space-y-6">
          <Link
            href="/"
            data-cursor="pointer"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-600 hover:text-[#2563eb] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home Overview</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs font-medium tracking-wider text-[#2563eb]">
                Events · Hackathons · Community
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.04]">
                Events, hackathons, and community highlights.
              </h1>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700">
                Explore interactive conference photography, campus developer sessions, and winning hackathon moments across Nairobi, Eldoret, and Konza Technopolis.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-5 font-mono text-xs font-medium">
              <Link
                href="/projects"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-[#2563eb] hover:text-[#059669] transition-colors"
              >
                <span>View Shipped Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#2563eb] transition-colors"
              >
                <span>About &amp; Technical Stack</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FlyThroughGallery onSelectEvent={handleSelectEvent} isStandalonePage />

      <section
        aria-labelledby="events-directory-heading"
        className="border-b border-slate-200/80 bg-white/40 py-16 sm:py-24 px-5 sm:px-6 md:px-10"
      >
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium tracking-wider text-[#2563eb]">
                Event Directory
              </p>
              <h2
                id="events-directory-heading"
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
              >
                All recorded events and milestones
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500">
              Click any card to open the high-resolution photo or video viewer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PORTFOLIO_DATA.events.map((evt) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => handleSelectEvent(evt, 0)}
                data-cursor="view"
                className="group flex flex-col text-left border-t border-slate-200 pt-5 transition-colors hover:border-[#2563eb] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={evt.coverImage}
                    alt={evt.title}
                    title={evt.title}
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 380px"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="font-medium text-[#059669]">{evt.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {evt.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">
                    {evt.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{evt.description}</p>
                  <p className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
                    <span>{evt.place}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <JourneySection />

      <EventLightbox
        event={activeSelection?.event ?? null}
        initialPhotoIndex={activeSelection?.initialPhotoIndex ?? 0}
        onClose={() => setActiveSelection(null)}
      />
    </SubpageShell>
  );
}
