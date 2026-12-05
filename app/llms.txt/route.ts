import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSiteUrl } from '@/lib/seo';

export async function GET() {
  const siteUrl = await getSiteUrl();
  const base = siteUrl || '';

  const lines: string[] = [
    `# ${PORTFOLIO_DATA.profile.name} (${PORTFOLIO_DATA.profile.handle})`,
    '',
    `> ${PORTFOLIO_DATA.profile.role} based in ${PORTFOLIO_DATA.profile.location}. ${PORTFOLIO_DATA.profile.degree}. Marketing Lead & team member at Teclaws (https://teclaws.com). ${PORTFOLIO_DATA.profile.availability}.`,
    '',
    '## Overview',
    PORTFOLIO_DATA.about.lead,
    ...PORTFOLIO_DATA.about.highlights.map((item) => `- ${item}`),
    '',
    '## Key Site Pages',
    `- [Home Overview](${base}/): Full portfolio overview, metrics summary, projects, competitions, skills, and contact.`,
    `- [About & Technical Stack](${base}/about): Engineering background, education, Teclaws role, metrics, interactive skills, and FAQs.`,
    `- [Featured Projects & Competitions](${base}/projects): Live GitHub repository showcase plus Zindi, Kaggle, and hackathon track record.`,
    `- [Events & 3D Gallery](${base}/events): Interactive 3D and 2D photo archive and career milestone timeline.`,
    `- [Sitemap](${base}/sitemap.xml): XML sitemap indexing all portfolio routes.`,
    '',
    '## Featured Software Projects',
    ...PORTFOLIO_DATA.fallbackProjects.map((proj) => {
      const demo = proj.homepage ? ` | Live Demo: ${proj.homepage}` : '';
      return `- [${proj.name}](${proj.url}) (${proj.language}): ${proj.description} Architecture notes: ${proj.details}${demo}`;
    }),
    '',
    '## Competitions & Hackathon Awards',
    ...PORTFOLIO_DATA.competitions.items.map((comp) => {
      const link = comp.url.startsWith('http') ? ` (${comp.url})` : '';
      return `- **${comp.title}** [${comp.platform}, ${comp.year}]: ${comp.rank} — ${comp.metric}. ${comp.summary}${link}`;
    }),
    '',
    '## Core Skills',
    `- ${PORTFOLIO_DATA.skills.items.map((s) => `${s.name} (${s.category})`).join(', ')}`,
    '',
    '## Frequently Asked Questions',
    ...PORTFOLIO_DATA.faqs.items.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      '',
    ]),
    '## Contact & Verified Profiles',
    `- Email: ${PORTFOLIO_DATA.profile.email}`,
    ...PORTFOLIO_DATA.profile.socials.map(
      (soc) => `- ${soc.label}: ${soc.url}`
    ),
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
