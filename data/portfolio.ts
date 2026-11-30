export interface EventItem {
  id: string;
  title: string;
  place: string;
  date: string;
  category: string;
  coverImage: string;
  video?: string;
  photos: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  homepage?: string;
  topics: string[];
  updatedAt: string;
  previewImage: string;
  details: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface CompetitionItem {
  id: string;
  platform: 'Zindi' | 'Kaggle' | 'Hackathon';
  title: string;
  rank: string;
  metric: string;
  domain: string;
  year: string;
  stack: string[];
  summary: string;
  url: string;
}

export type SkillCategory =
  | 'All'
  | 'Frontend'
  | 'Backend & Data'
  | 'AI / ML'
  | 'Cloud & DevOps'
  | 'Design'
  | 'Other';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  level: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Israel K. Nicodemus',
    shortName: 'IZZYTECH254',
    handle: '@izzytech254',
    role: 'Software Engineer (Full-stack + AI), UI/UX Designer, Tech Content Creator',
    degree: 'BSc Computer Science, University of Eldoret',
    location: 'Nairobi, Kenya',
    email: 'israelnicodemus10@gmail.com',
    availability: 'Open to full-time roles & freelance projects',
    socials: [
      {
        label: 'GitHub',
        handle: 'github.com/Izzytech254',
        url: 'https://github.com/Izzytech254',
      },
      {
        label: 'Instagram',
        handle: 'instagram.com/izzytech254',
        url: 'https://instagram.com/izzytech254',
      },
      {
        label: 'X / Twitter',
        handle: 'x.com/izzytech254',
        url: 'https://x.com/izzytech254',
      },
      {
        label: 'Zindi',
        handle: 'zindi.world/users/izzytech254',
        url: 'https://zindi.world/users/izzytech254',
      },
      {
        label: 'Kaggle',
        handle: 'kaggle.com/izzytech254',
        url: 'https://www.kaggle.com/izzytech254',
      },
      {
        label: 'Devpost',
        handle: 'devpost.com/Izzytech254',
        url: 'https://devpost.com/Izzytech254',
      },
      {
        label: 'Teclaws',
        handle: 'teclaws.com',
        url: 'https://teclaws.com',
      },
    ],
  },

  backgroundVideo: {
    src: '/videos/anime-fight-bg.mp4',
    poster: '/images/anime-fight-poster.jpg',
    alt: 'Looping anime battle energy clash backdrop',
  },

  backgroundAudio: {
    src: '/assets/aistudio/ORDINARY_-_Alex_Warren__Sax_Version__-_Enzo_Buonaurio_Sax_ae82075e.mp3',
    title: 'Ordinary (Sax Version)',
    artist: 'Enzo Buonaurio Sax',
    genre: 'Instrumental Sax',
  },

  hero: {
    kicker: 'ソフトウェア開発 · Software Engineer · @izzytech254 · Nairobi, Kenya',
    headlineLines: ['Israel K.', 'Nicodemus'],
    accentWord: 'Nicodemus',
    subcopy:
      'Israel Nicodemus (izzytech254) — Software Engineer building software that matters. · Full-stack · AI · Cloud · UI/UX Design',
    primaryCta: {
      label: 'Enter 3D Gallery',
      hoverLabel: 'Fly Through Events',
      href: '#gallery',
    },
    secondaryCta: {
      label: 'GitHub Repos',
      hoverLabel: '@izzytech254',
      href: '#projects',
    },
    collage: [
      {
        src: '/assets/aistudio/me_f3d20504.png',
        alt: 'Israel Nicodemus (Israel K. Nicodemus · @izzytech254), Software Engineer and Tech Content Creator in Nairobi, Kenya',
        caption: 'Israel K. Nicodemus · Teclaws',
        speed: 1.2,
      },
      {
        src: '/assets/aistudio/Screenshot_2025-10-19-23-58-46-053_com.twitter.android__1__a50be60a.jpg',
        alt: 'Israel K. Nicodemus at a developer meetup session',
        caption: 'Developer Community · Nairobi',
        speed: 0.75,
      },
      {
        src: '/assets/aistudio/Snapchat-1227844425_eae95735.jpg',
        alt: 'Israel K. Nicodemus (@izzytech254) portrait',
        caption: '@izzytech254',
        speed: 1.45,
      },
      {
        src: '/assets/aistudio/_techie_d4e6c60b.jpg',
        alt: 'Israel K. Nicodemus with peers at University of Eldoret during PayHero event',
        caption: 'University of Eldoret · PayHero',
        speed: 0.9,
      },
      {
        src: '/assets/aistudio/Teclaws_f37e3bd7.png',
        alt: 'Teclaws enterprise technology logo',
        caption: 'Teclaws · Marketing Lead',
        speed: 1.1,
      },
      {
        src: '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi__1__94523829.webp',
        alt: 'Israel K. Nicodemus at Standard Chartered Nairobi Marathon',
        caption: 'Standard Chartered Marathon',
        speed: 0.85,
      },
    ],
  },

  about: {
    sectionLabel: '01 — 概要 · About',
    headingLines: [
      'Full-stack, AI, cloud,',
      'and design that ships.',
    ],
    paragraphs: [
      "I love developing new things, solving real problems and creating impressive designs. I'm ambitious and driven to build products that create real value. I ship fast, design with care, and enjoy turning ideas into working products. I work across React, TypeScript, Python, SQL, AWS and Docker, and I'm also a tech content creator and the Marketing Lead at Teclaws.",
      'Teclaws is a Nairobi-based enterprise technology company offering cloud infrastructure, cybersecurity, software development, DevOps and AI solutions, where I serve as Marketing Lead and team member (teclaws.com).',
    ],
    highlightKeywords: [
      'developing',
      'real problems',
      'impressive designs',
      'React',
      'TypeScript',
      'Python',
      'SQL',
      'AWS',
      'Docker',
      'Marketing Lead',
      'Teclaws',
      'cloud infrastructure',
      'cybersecurity',
      'DevOps',
      'AI solutions',
    ],
  },

  marquees: {
    tickerText: 'FULL-STACK · AI · CLOUD · DESIGN · TECLAWS ·',
    techStack: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Next.js',
      'Node.js',
      'Python',
      'SQL',
      'PostgreSQL',
      'Gemini API',
      'AWS',
      'Docker',
    ],
  },

  stats: {
    sectionLabel: '02 — 実績 · Proof',
    headingLines: ['Measured in shipped', 'code and competitions.'],
    items: [
      { id: 'hackathons', label: 'Hackathon Wins', value: 3, suffix: '' },
      { id: 'zindi-rank', label: 'Zindi Global Rank (# of 100,000+ AI builders)', value: 5905, suffix: '' },
      { id: 'zindi-challenge', label: 'Zindi Challenge Position (# Public Leaderboard)', value: 2, suffix: '' },
      { id: 'platforms', label: 'Platforms (Zindi · Kaggle · Devpost · GitHub)', value: 4, suffix: '' },
    ],
  },

  events: [
    {
      id: 'evt-uoe-bsc',
      title: 'University of Eldoret',
      place: 'Eldoret, Kenya',
      date: 'TODO',
      category: 'Education',
      coverImage: '/assets/aistudio/_techie_d4e6c60b.jpg',
      photos: ['/assets/aistudio/_techie_d4e6c60b.jpg'],
      description: 'Graduated, BSc Computer Science.',
    },
    {
      id: 'evt-gdg-devfest-nairobi',
      title: 'GDG DevFest Nairobi',
      place: 'Nairobi, Kenya',
      date: 'TODO',
      category: 'Conference',
      coverImage: '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
      photos: [
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026__1__a91f8d49.jpg',
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026__2__1acfb2d0.jpg',
      ],
      description: 'Attended GDG DevFest Nairobi.',
    },
    {
      id: 'evt-stanchart-marathon',
      title: 'Standard Chartered Nairobi Marathon',
      place: 'Nairobi, Kenya',
      date: 'TODO',
      category: 'Volunteer',
      coverImage:
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi__1__94523829.webp',
      photos: [
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi__1__94523829.webp',
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi_5fd40314.webp',
      ],
      description: 'Volunteer at the Standard Chartered Nairobi Marathon.',
    },
    {
      id: 'evt-ktb-konza-2026',
      title: 'Kenya Tourism Board & Konza Technopolis Hackathon 2026',
      place: 'Konza Technopolis',
      date: 'TODO',
      category: 'Hackathon Winner',
      coverImage: '/images/konza-hackathon-2026.jpeg',
      photos: ['/images/konza-hackathon-2026.jpeg'],
      description: 'Winner with Nandi Verse.',
    },
    {
      id: 'evt-puffadders-hack-day',
      title: 'Puffadders Hack Day',
      place: 'TODO',
      date: 'TODO',
      category: 'Hackathon Winner',
      coverImage: '/images/event-zindi-datathon.jpg',
      photos: ['/images/event-zindi-datathon.jpg'],
      description: 'Winner, Best Use of Gemini API (HealthLens).',
    },
    {
      id: 'evt-payhero-uoe',
      title: 'PayHero Event, University of Eldoret',
      place: 'University of Eldoret',
      date: 'TODO',
      category: 'Event',
      coverImage: '/assets/aistudio/_techie_d4e6c60b.jpg',
      video:
        '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
      photos: [
        '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
        '/assets/aistudio/_techie_d4e6c60b.jpg',
      ],
      description: 'Participant at the PayHero event at University of Eldoret.',
    },
    {
      id: 'evt-teclaws',
      title: 'Teclaws',
      place: 'Nairobi, Kenya',
      date: 'TODO',
      category: 'Role',
      coverImage: '/assets/aistudio/Teclaws_f37e3bd7.png',
      photos: [
        '/assets/aistudio/Teclaws_f37e3bd7.png',
        '/assets/aistudio/me_f3d20504.png',
      ],
      description:
        'Marketing Lead and team member at Teclaws, a Nairobi-based enterprise technology company offering cloud infrastructure, cybersecurity, software development, DevOps and AI solutions.',
    },
  ] satisfies EventItem[],

  fallbackProjects: [
    {
      id: 'proj-majiflow',
      name: 'MajiFlow',
      description:
        'A marketplace for ordering drinking water from independent refill stations. Customers browse nearby stations, build a cart with a per-station delivery fee, check out and track delivery.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/majiflow',
      topics: ['marketplace', 'delivery', 'dashboard', 'PostgreSQL (Neon)'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/majiflow_project_1796055409119.jpg',
      details:
        'Stations get a storefront and dashboard to take orders, manage their catalogue and see their numbers. Sign-in by phone number (SMS one-time code) or email and password. Order types: delivery to a saved/pinned address, pickup, or send water to someone else.',
    },
    {
      id: 'proj-biasbreak',
      name: 'Bias-Break',
      description:
        'Make blind real-world choices, unlock the Bias Reveal, and discover how hidden assumptions shape judgment—teaching fairer decisions through experience.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/Bias-Break',
      homepage: 'https://biasbreak.vercel.app',
      topics: ['TypeScript', 'Next.js', 'SDG 5', 'Simulation'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/biasbreak_project_1796055410544.jpg',
      details:
        'See the decision. Reveal the assumption. Break the bias. Interactive cognitive bias and perspective-shift simulation platform aligned with UN Sustainable Development Goal 5 (Gender Equality). Live: https://biasbreak.vercel.app',
    },
    {
      id: 'proj-financial-stress',
      name: 'Financial-Stress-Prediction',
      description:
        'Zindi financial-stress ML competition pipeline predicting whether a customer experiences financial stress across monthly snapshots (40,000 training rows, 10,000 customers × 4 snapshots).',
      language: 'Python',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/Financial-Stress-Prediction',
      homepage: 'https://zindi.world/users/izzytech254',
      topics: ['Python', 'Machine Learning', 'Zindi', 'Feature Engineering'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/financial_stress_ml_1796055412541.jpg',
      details:
        'Competition solution for the Zindi Financial Stress Prediction Challenge (currently #2 on the public leaderboard with score 0.7449 across 979 participants).',
    },
    {
      id: 'proj-flex-lens',
      name: 'FixLens (flex-lens)',
      description:
        'An app that helps to solve computer problems—diagnoses Windows errors from your camera or a screenshot using Google Gemini vision and explains fixes in plain English.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/flex-lens',
      topics: ['TypeScript', 'Gemini Vision', 'Diagnostics', 'Multimodal AI'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/fixlens_project_1796055412095.jpg',
      details:
        'See it. Understand it. Fix it. FixLens analyzes camera captures or screenshots of computer error screens with Google Gemini vision and walks you through the fix.',
    },
    {
      id: 'proj-lingolens',
      name: 'LingoLens',
      description:
        'WINNER: Bonus Blog Post Prize, Amazon Nova AI Hackathon. A camera-first language learning app—point at any object to get translation, pronunciation guide, example sentence and one-tap TTS.',
      language: 'TypeScript',
      stars: 1,
      forks: 0,
      url: 'https://github.com/Izzytech254/Lingolens',
      homepage: 'https://devpost.com/software/lingolens-ig5q7s',
      topics: [
        'Next.js',
        'TypeScript',
        'Tailwind',
        'Node.js',
        'Amazon Nova',
        'Google Cloud TTS',
      ],
      updatedAt: 'Mar 2026',
      previewImage: '/images/projects/lingolens_project_1796055411113.jpg',
      details:
        'Built solo. Camera-first language learning app providing object translation, pronunciation guide, example sentence, and one-tap text-to-speech. Links: https://devpost.com/software/lingolens-ig5q7s · https://github.com/Izzytech254/Lingolens',
    },
    {
      id: 'proj-healthlens',
      name: 'HealthLens',
      description:
        'WINNER: Best Use of Gemini API, Puffadders Hack Day. Point your camera at medication bottles, food labels or menus to detect dangerous drug interactions and allergens, personalized to the user.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/dhecaptain/HealthLens',
      homepage: 'https://health-lens-kappa.vercel.app/',
      topics: ['React', 'TypeScript', 'Tailwind', 'Gemini 2.0 Flash', 'Vercel'],
      updatedAt: '95% accuracy · <3s',
      previewImage: '/images/projects/healthlens_project_1796055410664.jpg',
      details:
        'Built with David Wambua. My role: Gemini API integration, structured prompt engineering, image preprocessing (95% label accuracy) and response time under 3 seconds. Links: https://devpost.com/software/healthlens-8rsh0e · https://health-lens-kappa.vercel.app/',
    },
  ] satisfies ProjectItem[],

  journey: {
    sectionLabel: '05 — 経歴 · Journey',
    headingLines: ['Education, events,', 'and shipped builds.'],
    milestones: [
      {
        id: 'ms-uoe',
        period: 'TODO',
        title: 'University of Eldoret',
        subtitle: 'Graduated · BSc Computer Science',
        description: 'Graduated with a BSc in Computer Science from the University of Eldoret.',
        image: '/assets/aistudio/_techie_d4e6c60b.jpg',
        tag: 'Education',
      },
      {
        id: 'ms-gdg-devfest',
        period: 'TODO',
        title: 'GDG DevFest Nairobi',
        subtitle: 'Attended · Nairobi, Kenya',
        description: 'Attended GDG DevFest Nairobi.',
        image: '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
        tag: 'Community',
      },
      {
        id: 'ms-stanchart',
        period: 'TODO',
        title: 'Standard Chartered Nairobi Marathon',
        subtitle: 'Volunteer · Nairobi, Kenya',
        description: 'Volunteered at the Standard Chartered Nairobi Marathon.',
        image:
          '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi_5fd40314.webp',
        tag: 'Volunteer',
      },
      {
        id: 'ms-ktb-konza',
        period: 'TODO (2026)',
        title: 'Kenya Tourism Board & Konza Technopolis Hackathon 2026',
        subtitle: 'Winner with Nandi Verse · Konza Technopolis',
        description:
          "Winner with Nandi Verse, a digital tourism platform showcasing Kenya's cultural heritage, built with Mukuvi (James Ngandu).",
        image: '/images/konza-hackathon-2026.jpeg',
        tag: 'Hackathon Winner',
      },
      {
        id: 'ms-puffadders',
        period: 'TODO',
        title: 'Puffadders Hack Day',
        subtitle: 'Winner, Best Use of Gemini API (HealthLens)',
        description:
          'Winner of Best Use of Gemini API with HealthLens, built with David Wambua.',
        image: '/images/event-zindi-datathon.jpg',
        tag: 'Hackathon Winner',
      },
      {
        id: 'ms-payhero',
        period: 'TODO',
        title: 'PayHero Event, University of Eldoret',
        subtitle: 'Participant · University of Eldoret',
        description: 'Participant at the PayHero event at University of Eldoret.',
        image:
          '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
        tag: 'Event',
      },
      {
        id: 'ms-teclaws',
        period: 'TODO',
        title: 'Teclaws',
        subtitle: 'Marketing Lead and team member · Nairobi, Kenya',
        description:
          'Marketing Lead and team member at Teclaws, a Nairobi-based enterprise technology company offering cloud infrastructure, cybersecurity, software development, DevOps and AI solutions.',
        image: '/assets/aistudio/Teclaws_f37e3bd7.png',
        tag: 'Role',
      },
    ] satisfies JourneyMilestone[],
  },

  competitions: {
    sectionLabel: '06 — 競技 · Competitions',
    headingLines: ['Zindi, Kaggle,', 'and hackathons.'],
    items: [
      {
        id: 'comp-zindi-financial-stress',
        platform: 'Zindi',
        title: 'Beginner Track: Financial Stress Prediction Challenge (November Edition)',
        rank: '#2 (Public leaderboard)',
        metric: 'Score 0.7449 · 104 submissions · 979 participants',
        domain: 'Public leaderboard, final ranking pending',
        year: 'Closes 28 Dec 2026',
        stack: ['izzytech254 (Kenya)', 'Global Rank #5905 / 100,000+ AI builders'],
        summary:
          'izzytech254 (Kenya), ranked #5905 among 100,000+ AI builders. Currently #2 on the public leaderboard with score 0.7449, 104 submissions, and 979 participants. Public leaderboard, final ranking pending.',
        url: 'https://zindi.world/users/izzytech254',
      },
      {
        id: 'comp-kaggle-profile',
        platform: 'Kaggle',
        title: 'Kaggle Competitions',
        rank: 'Active',
        metric: 'Username: izzytech254',
        domain: 'Kaggle',
        year: 'TODO',
        stack: ['izzytech254'],
        summary: 'Active on Kaggle under username izzytech254.',
        url: 'https://www.kaggle.com/izzytech254',
      },
      {
        id: 'comp-hack-puffadders',
        platform: 'Hackathon',
        title: 'Puffadders Hack Day — HealthLens',
        rank: 'Winner (Best Use of Gemini API)',
        metric: '95% label accuracy · <3s response',
        domain: 'Built with David Wambua',
        year: 'TODO',
        stack: ['React', 'TypeScript', 'Tailwind', 'Gemini 2.0 Flash', 'Vercel'],
        summary:
          'Winner of Best Use of Gemini API for HealthLens, detecting drug interactions and allergens from medication bottles, food labels, and menus.',
        url: 'https://devpost.com/software/healthlens-8rsh0e',
      },
      {
        id: 'comp-hack-amazon-nova',
        platform: 'Hackathon',
        title: 'Amazon Nova AI Hackathon — LingoLens',
        rank: 'Prize Winner (Bonus Blog Post Prize)',
        metric: 'Built solo',
        domain: 'Camera-first language learning',
        year: 'TODO',
        stack: ['Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'Amazon Nova', 'Google Cloud TTS'],
        summary:
          'Prize winner (Bonus Blog Post Prize) for LingoLens, a solo-built camera-first language learning app with translation, pronunciation guide, example sentences, and one-tap TTS.',
        url: 'https://devpost.com/software/lingolens-ig5q7s',
      },
      {
        id: 'comp-hack-ktb-konza',
        platform: 'Hackathon',
        title: 'Kenya Tourism Board & Konza Technopolis Hackathon 2026',
        rank: 'Winner',
        metric: 'Nandi Verse',
        domain: 'Konza Technopolis',
        year: '2026',
        stack: ['React', 'Node.js', 'MongoDB'],
        summary:
          "Winner with Nandi Verse, a digital tourism platform showcasing Kenya's cultural heritage, built with Mukuvi (James Ngandu).",
        url: 'TODO',
      },
      {
        id: 'comp-hack-payhero',
        platform: 'Hackathon',
        title: 'PayHero Event at University of Eldoret',
        rank: 'Participant',
        metric: 'University of Eldoret',
        domain: 'Developer Event',
        year: 'TODO',
        stack: ['University of Eldoret'],
        summary: 'Participant at the PayHero event at University of Eldoret.',
        url: 'TODO',
      },
    ] satisfies CompetitionItem[],
  },

  skills: {
    sectionLabel: '07 — 技術 · Capabilities',
    headingLines: ['Interactive stack', 'and core tooling.'],
    items: [
      { id: 'sk-react', name: 'React', category: 'Frontend', level: 'Frontend' },
      { id: 'sk-ts', name: 'TypeScript', category: 'Frontend', level: 'Frontend' },
      { id: 'sk-js', name: 'JavaScript', category: 'Frontend', level: 'Frontend' },
      { id: 'sk-tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 'Frontend' },
      { id: 'sk-next', name: 'Next.js', category: 'Frontend', level: 'Frontend' },
      { id: 'sk-node', name: 'Node.js', category: 'Backend & Data', level: 'Backend & Data' },
      { id: 'sk-python', name: 'Python', category: 'Backend & Data', level: 'Backend & Data' },
      { id: 'sk-sql', name: 'SQL', category: 'Backend & Data', level: 'Backend & Data' },
      { id: 'sk-pg', name: 'PostgreSQL', category: 'Backend & Data', level: 'Backend & Data' },
      { id: 'sk-ai-app', name: 'AI app development', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-prompt', name: 'Prompt engineering', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-gemini', name: 'Gemini API', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-multimodal', name: 'Multimodal AI', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-ml', name: 'Machine learning', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-fe', name: 'Feature engineering', category: 'AI / ML', level: 'AI / ML' },
      { id: 'sk-aws', name: 'AWS', category: 'Cloud & DevOps', level: 'Cloud & DevOps' },
      { id: 'sk-docker', name: 'Docker', category: 'Cloud & DevOps', level: 'Cloud & DevOps' },
      { id: 'sk-uiux', name: 'UI/UX design', category: 'Design', level: 'Design' },
      { id: 'sk-resp', name: 'Responsive design', category: 'Design', level: 'Design' },
      { id: 'sk-content', name: 'Tech content creation', category: 'Other', level: 'Other' },
      { id: 'sk-marketing', name: 'Digital marketing', category: 'Other', level: 'Other' },
    ] satisfies SkillItem[],
  },

  faqs: {
    sectionLabel: '08 — 質問 · FAQ',
    headingLines: ['Common questions', 'before we collaborate.'],
    items: [
      {
        id: 'faq-do',
        question: 'What do you do?',
        answer:
          'I am Israel K. Nicodemus (Israel Nicodemus · izzytech254), a Software Engineer specializing in full-stack and AI development, UI/UX design, and tech content creation.',
      },
      {
        id: 'faq-available',
        question: 'Are you available for work?',
        answer: 'Yes, for both full-time roles and freelance projects.',
      },
      {
        id: 'faq-stack',
        question: "What's your stack?",
        answer: 'React, TypeScript, JavaScript, Python, Node.js, SQL, AWS, Docker.',
      },
      {
        id: 'faq-hire',
        question: 'How can I hire you?',
        answer: 'Email israelnicodemus10@gmail.com.',
      },
    ] satisfies FaqItem[],
  },

  contact: {
    sectionLabel: '09 — お問い合わせ · Contact',
    headline: "Let's build something.",
    subcopy:
      'Open to full-time roles and freelance projects across full-stack engineering, AI, cloud, and UI/UX design.',
    ctaLabel: 'israelnicodemus10@gmail.com',
    setupImage: '/images/anime-coding-desk.jpg',
    setupAlt:
      'Twilight anime dual-monitor software engineering desk overlooking futuristic skyline',
    setupCaption: '深夜の開発環境 · NIGHT CODING SETUP',
    footerWordmark: 'ISRAEL K. NICODEMUS',
  },
};
