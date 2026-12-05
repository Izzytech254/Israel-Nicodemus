import type { Metadata } from 'next';
import EventsShowcase from '@/components/EventsShowcase';
import { getSiteUrl } from '@/lib/seo';

const EVENTS_TITLE = 'Events, Hackathons & Gallery | Israel Nicodemus (izzytech254)';
const EVENTS_DESCRIPTION =
  'Interactive 3D photo archive, career journey timeline, and hackathon highlights across Nairobi, University of Eldoret, and Konza Technopolis.';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}/events` : '/events';

  return {
    title: EVENTS_TITLE,
    description: EVENTS_DESCRIPTION,
    alternates: { canonical },
    openGraph: {
      title: EVENTS_TITLE,
      description: EVENTS_DESCRIPTION,
      url: canonical,
      type: 'website',
    },
  };
}

export default function EventsPage() {
  return <EventsShowcase />;
}
