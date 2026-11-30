import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, Space_Grotesk } from 'next/font/google';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSiteUrl } from '@/lib/seo';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const SEO_TITLE = 'Israel Nicodemus (izzytech254) | Software Engineer';
const SEO_DESCRIPTION =
  'Israel Nicodemus (Israel K. Nicodemus · izzytech254) is a Full-stack & AI Software Engineer, UI/UX Designer, and Tech Content Creator in Nairobi, Kenya.';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    keywords: [
      'Israel Nicodemus',
      'Israel K. Nicodemus',
      'Israel Nicodemus Software Engineer',
      'izzytech254',
      '@izzytech254',
      'izzytech254 software engineer',
      'Software Engineer',
      'Software Engineer Nairobi',
      'Software Engineer Kenya',
      'Full-stack Software Engineer',
      'AI Software Engineer',
      'UI/UX Designer',
      'Tech Content Creator',
      'University of Eldoret Computer Science',
      'Teclaws',
      'MajiFlow',
      'HealthLens',
      'LingoLens',
      'Nandi Verse',
    ],
    authors: [{ name: 'Israel K. Nicodemus', url: 'https://github.com/Izzytech254' }],
    creator: 'Israel Nicodemus',
    publisher: 'Israel K. Nicodemus',
    category: 'technology',
    classification: 'Software Engineering Portfolio',
    icons: {
      icon: '/assets/aistudio/me_f3d20504.png',
      shortcut: '/assets/aistudio/me_f3d20504.png',
      apple: '/assets/aistudio/me_f3d20504.png',
    },
    alternates: {
      canonical: siteUrl ? `${siteUrl}/` : '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
      type: 'profile',
      firstName: 'Israel',
      lastName: 'Nicodemus',
      username: 'izzytech254',
      locale: 'en_US',
      siteName: 'Israel Nicodemus (izzytech254)',
      ...(siteUrl ? { url: `${siteUrl}/` } : {}),
      images: [
        {
          url: '/assets/aistudio/me_f3d20504.png',
          width: 1024,
          height: 1024,
          alt: 'Israel K. Nicodemus (izzytech254) — Software Engineer & Tech Content Creator',
        },
        {
          url: '/images/anime-coding-desk.jpg',
          width: 1200,
          height: 630,
          alt: 'Israel Nicodemus (izzytech254) — Software Engineer Portfolio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@izzytech254',
      creator: '@izzytech254',
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
      images: ['/assets/aistudio/me_f3d20504.png'],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteUrl = await getSiteUrl();
  const basePrefix = siteUrl ? `${siteUrl}/` : '';
  const portraitUrl = siteUrl
    ? `${siteUrl}/assets/aistudio/me_f3d20504.png`
    : '/assets/aistudio/me_f3d20504.png';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        ...(siteUrl ? { '@id': `${siteUrl}/#profilepage`, url: `${siteUrl}/` } : {}),
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        mainEntity: { '@id': `${basePrefix}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${basePrefix}#person`,
        name: 'Israel K. Nicodemus',
        givenName: 'Israel',
        additionalName: 'K.',
        familyName: 'Nicodemus',
        alternateName: [
          'Israel Nicodemus',
          'izzytech254',
          '@izzytech254',
          'Israel Nicodemus Software Engineer',
        ],
        jobTitle: 'Software Engineer (Full-stack + AI)',
        description: SEO_DESCRIPTION,
        email: `mailto:${PORTFOLIO_DATA.profile.email}`,
        image: portraitUrl,
        ...(siteUrl ? { url: `${siteUrl}/` } : {}),
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Software Engineer',
          occupationLocation: {
            '@type': 'City',
            name: 'Nairobi',
          },
          skills: PORTFOLIO_DATA.skills.items.map((item) => item.name).join(', '),
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nairobi',
          addressCountry: 'KE',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'University of Eldoret',
        },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: 'BSc Computer Science',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'Teclaws',
          url: 'https://teclaws.com',
        },
        award: [
          'Best Use of Gemini API — Puffadders Hack Day (HealthLens)',
          'Bonus Blog Post Prize — Amazon Nova AI Hackathon (LingoLens)',
          'Winner — Kenya Tourism Board & Konza Technopolis Hackathon 2026 (Nandi Verse)',
        ],
        knowsAbout: PORTFOLIO_DATA.skills.items.map((item) => item.name),
        sameAs: PORTFOLIO_DATA.profile.socials.map((soc) => soc.url),
      },
      {
        '@type': 'WebSite',
        '@id': `${basePrefix}#website`,
        name: 'Israel Nicodemus (izzytech254) | Software Engineer',
        alternateName: ['izzytech254', 'Israel K. Nicodemus', 'Israel Nicodemus'],
        description: SEO_DESCRIPTION,
        publisher: { '@id': `${basePrefix}#person` },
        ...(siteUrl ? { url: `${siteUrl}/` } : {}),
      },
      {
        '@type': 'ItemList',
        name: 'Featured Software Engineering Projects by Israel Nicodemus (izzytech254)',
        itemListElement: PORTFOLIO_DATA.fallbackProjects.map((proj, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: proj.name,
            description: proj.description,
            programmingLanguage: proj.language,
            keywords: proj.topics.join(', '),
            author: { '@id': `${basePrefix}#person` },
            ...(proj.url.startsWith('http') ? { codeRepository: proj.url } : {}),
            ...(proj.homepage?.startsWith('http') ? { url: proj.homepage } : {}),
          },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: PORTFOLIO_DATA.faqs.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${spaceGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-slate-900 font-sans antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
