import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import AboutSection from '@/components/AboutSection';
import FaqSection from '@/components/FaqSection';
import SkillsSection from '@/components/SkillsSection';
import StatsSection from '@/components/StatsSection';
import SubpageShell from '@/components/SubpageShell';
import { getSiteUrl } from '@/lib/seo';

const ABOUT_TITLE = 'About & Technical Stack | Israel Nicodemus (izzytech254)';
const ABOUT_DESCRIPTION =
  'Background, BSc Computer Science at University of Eldoret, Marketing Lead role at Teclaws, full-stack & AI skills, and FAQs for Israel K. Nicodemus.';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}/about` : '/about';

  return {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    alternates: { canonical },
    openGraph: {
      title: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
      url: canonical,
      type: 'profile',
    },
  };
}

export default function AboutPage() {
  return (
    <SubpageShell>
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
                Profile · Background · Stack
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.04]">
                About Israel K. Nicodemus.
              </h1>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700">
                Full-stack, AI, and cloud software engineer based in Nairobi, Kenya — combining BSc Computer Science fundamentals with hands-on product design and delivery at Teclaws.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-5 font-mono text-xs font-medium">
              <Link
                href="/projects"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-[#2563eb] hover:text-[#059669] transition-colors"
              >
                <span>Browse Featured Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/events"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#2563eb] transition-colors"
              >
                <span>Events &amp; 3D Gallery</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AboutSection isStandalonePage />
      <StatsSection />
      <SkillsSection />
      <FaqSection />
    </SubpageShell>
  );
}
