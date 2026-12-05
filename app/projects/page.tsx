import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import CompetitionsSection from '@/components/CompetitionsSection';
import ProjectsSection from '@/components/ProjectsSection';
import SubpageShell from '@/components/SubpageShell';
import { getGitHubProjects } from '@/lib/github';
import { getSiteUrl } from '@/lib/seo';

export const revalidate = 1800;

const PROJECTS_TITLE = 'Projects & Competitions | Israel Nicodemus (izzytech254)';
const PROJECTS_DESCRIPTION =
  'Shipped software engineering projects including MajiFlow, Bias-Break, HealthLens, LingoLens, FixLens, and competitive ML records on Zindi and Kaggle.';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}/projects` : '/projects';

  return {
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    alternates: { canonical },
    openGraph: {
      title: PROJECTS_TITLE,
      description: PROJECTS_DESCRIPTION,
      url: canonical,
      type: 'website',
    },
  };
}

export default async function ProjectsPage() {
  const { projects, source } = await getGitHubProjects();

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
                Repositories · Hackathons · Machine Learning
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.04]">
                Featured Projects &amp; Competitions.
              </h1>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700">
                Production web apps, multimodal Gemini &amp; Amazon Nova tools, and machine learning pipelines built by Israel K. Nicodemus (@izzytech254).
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-5 font-mono text-xs font-medium">
              <Link
                href="/about"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 text-[#2563eb] hover:text-[#059669] transition-colors"
              >
                <span>About &amp; Technical Stack</span>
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

      <ProjectsSection
        initialProjects={projects}
        initialSource={source}
        isStandalonePage
      />
      <CompetitionsSection />
    </SubpageShell>
  );
}
