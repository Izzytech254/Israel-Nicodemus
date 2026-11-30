import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Israel Nicodemus (izzytech254) | Software Engineer',
    short_name: 'izzytech254',
    description:
      'Israel Nicodemus (Israel K. Nicodemus · izzytech254) — Full-stack & AI Software Engineer, UI/UX Designer & Tech Content Creator in Nairobi, Kenya.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/assets/aistudio/me_f3d20504.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/assets/aistudio/Teclaws_f37e3bd7.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
