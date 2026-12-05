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
    alt: 'Subtle animated ambient backdrop',
  },

  backgroundAudio: {
    src: '/assets/aistudio/ORDINARY_-_Alex_Warren__Sax_Version__-_Enzo_Buonaurio_Sax_ae82075e.mp3',
    title: 'Ordinary (Sax Version)',
    artist: 'Enzo Buonaurio Sax',
    genre: 'Instrumental Sax',
  },

  hero: {
    kicker: 'Software Engineer · Nairobi, Kenya · @izzytech254',
    headlineLines: ['Israel K.', 'Nicodemus'],
    accentWord: 'Nicodemus',
    subcopy:
      'Full-stack, AI, and cloud software engineer crafting fast web products and intuitive UI/UX experiences.',
    nextStepGuidance:
      'Looking to hire or collaborate on a product? Start a conversation below or browse shipped repositories.',
    primaryCta: {
      label: 'Contact / Hire Me',
      hoverLabel: 'Start a Project',
      href: '#contact',
    },
    secondaryCta: {
      label: 'Explore Projects',
      hoverLabel: 'View GitHub Work',
      href: '/projects',
    },
    collage: [
      {
        src: '/assets/aistudio/me_f3d20504.png',
        alt: 'Israel Nicodemus (@izzytech254), Software Engineer in Nairobi, Kenya',
        caption: 'Israel K. Nicodemus · Nairobi',
        speed: 1.0,
      },
      {
        src: '/assets/aistudio/_techie_d4e6c60b.jpg',
        alt: 'Israel K. Nicodemus with peers at the University of Eldoret PayHero event',
        caption: 'University of Eldoret · PayHero',
        speed: 0.85,
      },
      {
        src: '/assets/aistudio/Screenshot_2025-10-19-23-58-46-053_com.twitter.android__1__a50be60a.jpg',
        alt: 'Israel K. Nicodemus at a developer meetup session in Nairobi',
        caption: 'Developer Community · Nairobi',
        speed: 0.75,
      },
    ],
  },

  about: {
    sectionLabel: '01 · About Me',
    headingLines: [
      'Full-stack, AI, cloud,',
      'and design that ships.',
    ],
    lead: 'I build practical software products, solve real-world problems, and pair clean engineering with thoughtful UI/UX design.',
    highlights: [
      'Full-stack engineering with React, Next.js, TypeScript, Node.js, Python, and PostgreSQL.',
      'Applied AI systems using Gemini Vision, multimodal prompts, and predictive ML pipelines.',
      'Cloud deployment and DevOps with AWS and Docker for fast, reliable production apps.',
      'Marketing Lead and team member at Teclaws (teclaws.com), an enterprise cloud, cybersecurity, and AI company in Nairobi.',
    ],
    paragraphs: [
      'I build practical software products, solve real-world problems, and pair clean engineering with thoughtful UI/UX design.',
      'At Teclaws, a Nairobi enterprise technology firm delivering cloud infrastructure, cybersecurity, DevOps, and AI solutions, I serve as Marketing Lead and team member.',
    ],
    highlightKeywords: [
      'practical software',
      'UI/UX design',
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
    sectionLabel: '02 · Proof & Metrics',
    headingLines: ['Measured in shipped', 'code and competitions.'],
    items: [
      { id: 'hackathons', label: 'Hackathon Wins', value: 3, suffix: '' },
      { id: 'zindi-rank', label: 'Zindi Global Rank (of 100,000+ AI builders)', value: 5905, suffix: '' },
      { id: 'zindi-challenge', label: 'Zindi Public Leaderboard Rank', value: 2, suffix: '' },
      { id: 'platforms', label: 'Active Platforms (Zindi, Kaggle, Devpost, GitHub)', value: 4, suffix: '' },
    ],
  },

  events: [
    {
      id: 'evt-uoe-bsc',
      title: 'University of Eldoret',
      place: 'Eldoret, Kenya',
      date: 'Alumni',
      category: 'Education',
      coverImage: '/assets/aistudio/_techie_d4e6c60b.jpg',
      photos: ['/assets/aistudio/_techie_d4e6c60b.jpg'],
      description: 'Graduated with a BSc in Computer Science from the University of Eldoret.',
    },
    {
      id: 'evt-gdg-devfest-nairobi',
      title: 'GDG DevFest Nairobi',
      place: 'Nairobi, Kenya',
      date: 'DevFest 2026',
      category: 'Conference',
      coverImage: '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
      photos: [
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026__1__a91f8d49.jpg',
        '/assets/aistudio/_devfest_devfestnairobi__devfest2026__2__1acfb2d0.jpg',
      ],
      description: 'Joined the Nairobi developer community at GDG DevFest Nairobi.',
    },
    {
      id: 'evt-stanchart-marathon',
      title: 'Standard Chartered Nairobi Marathon',
      place: 'Nairobi, Kenya',
      date: 'Volunteer',
      category: 'Community',
      coverImage:
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi__1__94523829.webp',
      photos: [
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi__1__94523829.webp',
        '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi_5fd40314.webp',
      ],
      description: 'Volunteered at the Standard Chartered Nairobi Marathon.',
    },
    {
      id: 'evt-ktb-konza-2026',
      title: 'Kenya Tourism Board & Konza Technopolis Hackathon 2026',
      place: 'Konza Technopolis, Kenya',
      date: '2026',
      category: 'Hackathon Winner',
      coverImage: '/images/konza-hackathon-2026.jpeg',
      photos: ['/images/konza-hackathon-2026.jpeg'],
      description: "Won with Nandi Verse, a digital platform highlighting Kenya's cultural heritage.",
    },
    {
      id: 'evt-puffadders-hack-day',
      title: 'Puffadders Hack Day',
      place: 'Nairobi, Kenya',
      date: 'Winner',
      category: 'Hackathon Winner',
      coverImage: '/images/event-zindi-datathon.jpg',
      photos: ['/images/event-zindi-datathon.jpg'],
      description: 'Won Best Use of Gemini API with HealthLens.',
    },
    {
      id: 'evt-payhero-uoe',
      title: 'PayHero Event, University of Eldoret',
      place: 'University of Eldoret',
      date: 'Community',
      category: 'Event',
      coverImage: '/assets/aistudio/_techie_d4e6c60b.jpg',
      video:
        '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
      photos: [
        '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
        '/assets/aistudio/_techie_d4e6c60b.jpg',
      ],
      description: 'Participated in the PayHero developer event at University of Eldoret.',
    },
    {
      id: 'evt-teclaws',
      title: 'Teclaws',
      place: 'Nairobi, Kenya',
      date: 'Current',
      category: 'Role',
      coverImage: '/assets/aistudio/Teclaws_f37e3bd7.png',
      photos: [
        '/assets/aistudio/Teclaws_f37e3bd7.png',
        '/assets/aistudio/me_f3d20504.png',
      ],
      description:
        'Marketing Lead and team member at Teclaws, an enterprise cloud, cybersecurity, software, DevOps, and AI firm in Nairobi.',
    },
  ] satisfies EventItem[],

  fallbackProjects: [
    {
      id: 'proj-majiflow',
      name: 'MajiFlow',
      description:
        'Water-refill marketplace where customers browse nearby stations, place delivery or pickup orders, and track fulfillment.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/majiflow',
      topics: ['marketplace', 'delivery', 'dashboard', 'PostgreSQL (Neon)'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/majiflow_project_1796055409119.jpg',
      details:
        'Includes station storefronts, catalog and analytics dashboards, SMS OTP or email sign-in, and delivery, pickup, or third-party gifting workflows.',
    },
    {
      id: 'proj-biasbreak',
      name: 'Bias-Break',
      description:
        'Interactive scenario simulation where blind real-world choices unlock a Bias Reveal aligned with UN SDG 5.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/Bias-Break',
      homepage: 'https://biasbreak.vercel.app',
      topics: ['TypeScript', 'Next.js', 'SDG 5', 'Simulation'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/biasbreak_project_1796055410544.jpg',
      details:
        'Guides participants through blind decisions before exposing hidden assumptions to build fairer judgment in everyday workplaces.',
    },
    {
      id: 'proj-financial-stress',
      name: 'Financial-Stress-Prediction',
      description:
        'Zindi machine learning pipeline predicting monthly customer financial stress across 40,000 training snapshots.',
      language: 'Python',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/Financial-Stress-Prediction',
      homepage: 'https://zindi.world/users/izzytech254',
      topics: ['Python', 'Machine Learning', 'Zindi', 'Feature Engineering'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/financial_stress_ml_1796055412541.jpg',
      details:
        'Ranked #2 on the Zindi Financial Stress Prediction public leaderboard (score 0.7449 among 979 participants).',
    },
    {
      id: 'proj-flex-lens',
      name: 'FixLens (flex-lens)',
      description:
        'Windows troubleshooter using Google Gemini Vision to diagnose error screens from photos and explain clear fixes.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/Izzytech254/flex-lens',
      topics: ['TypeScript', 'Gemini Vision', 'Diagnostics', 'Multimodal AI'],
      updatedAt: 'Nov 2026',
      previewImage: '/images/projects/fixlens_project_1796055412095.jpg',
      details:
        'Captures screenshots or camera photos of desktop errors and returns step-by-step plain-English troubleshooting guidance.',
    },
    {
      id: 'proj-lingolens',
      name: 'LingoLens',
      description:
        'Amazon Nova AI Hackathon prize winner: camera-first object translation with pronunciation tips and one-tap audio.',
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
        'Built solo for real-world language practice: point at everyday objects to hear instant translations, example sentences, and Google Cloud TTS audio.',
    },
    {
      id: 'proj-healthlens',
      name: 'HealthLens',
      description:
        'Gemini API hackathon winner scanning medication bottles and food labels to flag drug interactions and allergens.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/dhecaptain/HealthLens',
      homepage: 'https://health-lens-kappa.vercel.app/',
      topics: ['React', 'TypeScript', 'Tailwind', 'Gemini 2.0 Flash', 'Vercel'],
      updatedAt: '95% accuracy · <3s',
      previewImage: '/images/projects/healthlens_project_1796055410664.jpg',
      details:
        'Co-built with David Wambua. Owned Gemini API integration, structured prompt design, and preprocessing for 95% label accuracy under 3 seconds.',
    },
  ] satisfies ProjectItem[],

  journey: {
    sectionLabel: '05 · Career Journey',
    headingLines: ['Education, events,', 'and shipped builds.'],
    milestones: [
      {
        id: 'ms-uoe',
        period: 'Degree',
        title: 'University of Eldoret',
        subtitle: 'Graduated · BSc Computer Science',
        description: 'Earned a BSc in Computer Science at the University of Eldoret.',
        image: '/assets/aistudio/_techie_d4e6c60b.jpg',
        tag: 'Education',
      },
      {
        id: 'ms-gdg-devfest',
        period: 'DevFest 2026',
        title: 'GDG DevFest Nairobi',
        subtitle: 'Conference · Nairobi, Kenya',
        description: 'Connected with Kenya’s engineering ecosystem at GDG DevFest Nairobi.',
        image: '/assets/aistudio/_devfest_devfestnairobi__devfest2026_7f32ef65.jpg',
        tag: 'Community',
      },
      {
        id: 'ms-stanchart',
        period: 'Community',
        title: 'Standard Chartered Nairobi Marathon',
        subtitle: 'Volunteer · Nairobi, Kenya',
        description: 'Supported community operations as a Standard Chartered Nairobi Marathon volunteer.',
        image:
          '/assets/aistudio/Showing_up_is_a_victory_of_its_own._Every_step_counts.__stanchartmarathon__Nairobi_5fd40314.webp',
        tag: 'Volunteer',
      },
      {
        id: 'ms-ktb-konza',
        period: '2026',
        title: 'Kenya Tourism Board & Konza Technopolis Hackathon 2026',
        subtitle: 'Winner with Nandi Verse · Konza Technopolis',
        description:
          "Built and won with Nandi Verse, a cultural tourism platform co-created with Mukuvi (James Ngandu).",
        image: '/images/konza-hackathon-2026.jpeg',
        tag: 'Hackathon Winner',
      },
      {
        id: 'ms-puffadders',
        period: 'Hackathon',
        title: 'Puffadders Hack Day',
        subtitle: 'Winner · Best Use of Gemini API (HealthLens)',
        description:
          'Won Best Use of Gemini API for HealthLens, co-built with David Wambua.',
        image: '/images/event-zindi-datathon.jpg',
        tag: 'Hackathon Winner',
      },
      {
        id: 'ms-payhero',
        period: 'Campus Event',
        title: 'PayHero Event, University of Eldoret',
        subtitle: 'Participant · University of Eldoret',
        description: 'Participated in the PayHero fintech developer session at University of Eldoret.',
        image:
          '/assets/aistudio/_fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp___payherokenya_95c4b7ad.mp4',
        tag: 'Event',
      },
      {
        id: 'ms-teclaws',
        period: 'Current',
        title: 'Teclaws',
        subtitle: 'Marketing Lead & Team Member · Nairobi, Kenya',
        description:
          'Driving growth and collaboration at Teclaws across cloud infrastructure, cybersecurity, DevOps, and AI delivery.',
        image: '/assets/aistudio/Teclaws_f37e3bd7.png',
        tag: 'Role',
      },
    ] satisfies JourneyMilestone[],
  },

  competitions: {
    sectionLabel: '06 · Competitions',
    headingLines: ['Zindi, Kaggle,', 'and hackathons.'],
    items: [
      {
        id: 'comp-zindi-financial-stress',
        platform: 'Zindi',
        title: 'Financial Stress Prediction Challenge (Nov Edition)',
        rank: '#2 (Public Leaderboard)',
        metric: '0.7449 score · 979 participants',
        domain: 'Tabular ML · 104 submissions',
        year: '2026',
        stack: ['izzytech254 (Kenya)', 'Global Rank #5905 / 100k+'],
        summary:
          'Ranked #2 on the public leaderboard (0.7449) across 979 participants while holding global rank #5905 among 100,000+ AI builders.',
        url: 'https://zindi.world/users/izzytech254',
      },
      {
        id: 'comp-kaggle-profile',
        platform: 'Kaggle',
        title: 'Kaggle Competitions & Notebooks',
        rank: 'Active Competitor',
        metric: 'Handle: izzytech254',
        domain: 'Applied Data Science',
        year: 'Active',
        stack: ['izzytech254', 'Python', 'ML'],
        summary: 'Competing on applied machine learning benchmarks and feature engineering workflows on Kaggle.',
        url: 'https://www.kaggle.com/izzytech254',
      },
      {
        id: 'comp-hack-puffadders',
        platform: 'Hackathon',
        title: 'Puffadders Hack Day — HealthLens',
        rank: 'Winner (Best Use of Gemini API)',
        metric: '95% accuracy · <3s latency',
        domain: 'Built with David Wambua',
        year: 'Awarded',
        stack: ['React', 'TypeScript', 'Tailwind', 'Gemini 2.0 Flash', 'Vercel'],
        summary:
          'Awarded Best Use of Gemini API for scanning medication bottles and food labels to warn users about allergens and drug interactions.',
        url: 'https://devpost.com/software/healthlens-8rsh0e',
      },
      {
        id: 'comp-hack-amazon-nova',
        platform: 'Hackathon',
        title: 'Amazon Nova AI Hackathon — LingoLens',
        rank: 'Prize Winner (Bonus Blog Post Prize)',
        metric: 'Solo Build',
        domain: 'Multimodal Language App',
        year: 'Awarded',
        stack: ['Next.js', 'TypeScript', 'Node.js', 'Amazon Nova', 'Google Cloud TTS'],
        summary:
          'Won the Bonus Blog Post Prize for LingoLens, a solo camera-first language tool with object translation and instant TTS audio.',
        url: 'https://devpost.com/software/lingolens-ig5q7s',
      },
      {
        id: 'comp-hack-ktb-konza',
        platform: 'Hackathon',
        title: 'KTB & Konza Technopolis Hackathon 2026',
        rank: 'Winner',
        metric: 'Nandi Verse',
        domain: 'Konza Technopolis, Kenya',
        year: '2026',
        stack: ['React', 'Node.js', 'MongoDB'],
        summary:
          "Built the winning digital tourism experience Nandi Verse showcasing Kenya's cultural heritage alongside Mukuvi (James Ngandu).",
        url: 'Konza Winner',
      },
      {
        id: 'comp-hack-payhero',
        platform: 'Hackathon',
        title: 'PayHero Event — University of Eldoret',
        rank: 'Participant',
        metric: 'University of Eldoret',
        domain: 'Fintech Developer Event',
        year: 'Campus',
        stack: ['University of Eldoret', 'Fintech'],
        summary: 'Engaged with student developers and fintech API integrations during the PayHero campus event.',
        url: 'Eldoret, KE',
      },
    ] satisfies CompetitionItem[],
  },

  skills: {
    sectionLabel: '07 · Capabilities',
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
    sectionLabel: '08 · Frequently Asked Questions',
    headingLines: ['Common questions', 'before we collaborate.'],
    items: [
      {
        id: 'faq-do',
        question: 'What do you specialize in?',
        answer:
          'I am Israel K. Nicodemus (@izzytech254), a full-stack and AI software engineer focused on web applications, UI/UX design, cloud deployment, and developer content.',
      },
      {
        id: 'faq-available',
        question: 'Are you available for full-time roles or freelance work?',
        answer:
          'Yes — I am actively open to both full-time engineering roles and select freelance product builds.',
      },
      {
        id: 'faq-stack',
        question: 'Which core technologies do you work with?',
        answer:
          'TypeScript, React, Next.js, Node.js, Python, PostgreSQL, Gemini/multimodal AI APIs, AWS, and Docker.',
      },
      {
        id: 'faq-hire',
        question: 'How should we get in touch to start a project?',
        answer:
          'Send a short brief to israelnicodemus10@gmail.com with your timeline and goals — I respond within 24 hours.',
      },
    ] satisfies FaqItem[],
  },

  contact: {
    sectionLabel: '09 · Contact',
    headline: "Let's build something.",
    subcopy:
      'Open to full-time software engineering roles and freelance projects across web, AI, cloud, and UI/UX design.',
    ctaLabel: 'israelnicodemus10@gmail.com',
    setupImage: '/images/anime-coding-desk.jpg',
    setupAlt: 'Dual-monitor software engineering workspace setup at night',
    setupCaption: 'Workspace · Nairobi, Kenya',
    footerWordmark: 'ISRAEL K. NICODEMUS',
  },
};
