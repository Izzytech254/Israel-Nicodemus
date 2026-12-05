'use client';

import type { ReactNode } from 'react';
import AmbientAudioPlayer from './AmbientAudioPlayer';
import AnimeBackgroundVideo from './AnimeBackgroundVideo';
import ContactSection from './ContactSection';
import FilmGrainAndCursor from './FilmGrainAndCursor';
import Navbar from './Navbar';
import SmoothScrollProvider from './SmoothScrollProvider';

interface SubpageShellProps {
  children: ReactNode;
  isModalOpen?: boolean;
  pauseForMedia?: boolean;
}

export default function SubpageShell({
  children,
  isModalOpen = false,
  pauseForMedia = false,
}: SubpageShellProps) {
  return (
    <SmoothScrollProvider isModalOpen={isModalOpen}>
      <AnimeBackgroundVideo />
      <FilmGrainAndCursor />
      <Navbar />
      <AmbientAudioPlayer pauseForMedia={pauseForMedia} />

      <main className="relative z-10 bg-transparent pt-[var(--nav-h)]">
        {children}
      </main>

      <ContactSection />
    </SmoothScrollProvider>
  );
}
