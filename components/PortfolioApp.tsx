'use client';

import { useCallback, useState } from 'react';
import type { EventItem, ProjectItem } from '@/data/portfolio';
import AboutSection from './AboutSection';
import AmbientAudioPlayer from './AmbientAudioPlayer';
import AnimeBackgroundVideo from './AnimeBackgroundVideo';
import CompetitionsSection from './CompetitionsSection';
import ContactSection from './ContactSection';
import EventLightbox from './EventLightbox';
import FaqSection from './FaqSection';
import FilmGrainAndCursor from './FilmGrainAndCursor';
import FlyThroughGallery from './FlyThroughGallery';
import HeroSection from './HeroSection';
import JourneySection from './JourneySection';
import MarqueeBand from './MarqueeBand';
import Navbar from './Navbar';
import PageLoader from './PageLoader';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import SmoothScrollProvider from './SmoothScrollProvider';
import StatsSection from './StatsSection';

interface PortfolioAppProps {
  initialProjects: ProjectItem[];
  initialProjectSource: 'github' | 'fallback';
}

export default function PortfolioApp({
  initialProjects,
  initialProjectSource,
}: PortfolioAppProps) {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeSelection, setActiveSelection] = useState<{
    event: EventItem;
    initialPhotoIndex: number;
  } | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleSelectEvent = useCallback((event: EventItem, initialPhotoIndex = 0) => {
    setActiveSelection({ event, initialPhotoIndex });
  }, []);

  return (
    <SmoothScrollProvider isModalOpen={Boolean(activeSelection)}>
      <AnimeBackgroundVideo />
      <FilmGrainAndCursor />
      <PageLoader onComplete={handleLoaderComplete} />
      <Navbar />
      <AmbientAudioPlayer pauseForMedia={Boolean(activeSelection?.event.video)} />

      <main className="relative z-10 bg-transparent">
        <HeroSection loaderDone={loaderDone} />
        <AboutSection />
        <MarqueeBand onSelectEvent={handleSelectEvent} />
        <StatsSection />
        <FlyThroughGallery onSelectEvent={handleSelectEvent} />
        <ProjectsSection
          initialProjects={initialProjects}
          initialSource={initialProjectSource}
        />
        <JourneySection />
        <CompetitionsSection />
        <SkillsSection />
        <FaqSection />
      </main>

      <ContactSection />

      <EventLightbox
        event={activeSelection?.event ?? null}
        initialPhotoIndex={activeSelection?.initialPhotoIndex ?? 0}
        onClose={() => setActiveSelection(null)}
      />
    </SmoothScrollProvider>
  );
}
