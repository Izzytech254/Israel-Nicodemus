'use client';

import Image from 'next/image';
import {
  BrainCircuit,
  Code2,
  Github,
  Instagram,
  Trophy,
  Twitter,
} from 'lucide-react';
import type { ComponentType } from 'react';

interface SocialLogoProps {
  label: string;
  size?: 'sm' | 'md';
}

const STYLE_MAP: Record<
  string,
  {
    Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    badgeClass: string;
  }
> = {
  GitHub: {
    Icon: Github,
    badgeClass:
      'bg-gradient-to-br from-[#24292e] via-[#4338ca] to-[#7c3aed] text-white border-[#6366f1]/40',
  },
  Instagram: {
    Icon: Instagram,
    badgeClass:
      'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white border-[#d62976]/30',
  },
  'X / Twitter': {
    Icon: Twitter,
    badgeClass:
      'bg-gradient-to-br from-[#38bdf8] via-[#0ea5e9] to-[#2563eb] text-white border-[#0ea5e9]/40',
  },
  Zindi: {
    Icon: Trophy,
    badgeClass:
      'bg-gradient-to-br from-[#059669] to-[#0d9488] text-[#fef08a] border-[#059669]/40',
  },
  Kaggle: {
    Icon: BrainCircuit,
    badgeClass:
      'bg-gradient-to-br from-[#20beff] to-[#0284c7] text-white border-[#20beff]/40',
  },
  Devpost: {
    Icon: Code2,
    badgeClass:
      'bg-gradient-to-br from-[#0f766e] via-[#0891b2] to-[#1d4ed8] text-white border-[#0891b2]/40',
  },
};

export default function SocialLogo({ label, size = 'md' }: SocialLogoProps) {
  const isSmall = size === 'sm';
  const boxClass = isSmall ? 'h-7 w-7 rounded-lg' : 'h-11 w-11 rounded-xl';
  const iconClass = isSmall ? 'h-4 w-4' : 'h-5 w-5';

  if (label === 'Teclaws') {
    return (
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-[#2563eb]/50 bg-[#03050a] shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:border-[#2563eb] ${boxClass}`}
      >
        <Image
          src="/images/teclaws-icon.png"
          alt="Teclaws emblem"
          width={isSmall ? 28 : 44}
          height={isSmall ? 28 : 44}
          loading="eager"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const entry = STYLE_MAP[label] ?? {
    Icon: Code2,
    badgeClass:
      'bg-gradient-to-br from-[#2563eb] to-[#059669] text-white border-[#2563eb]/30',
  };
  const Icon = entry.Icon;

  return (
    <span
      className={`flex shrink-0 items-center justify-center border shadow-xs transition-transform duration-200 group-hover:scale-105 ${boxClass} ${entry.badgeClass}`}
    >
      <Icon className={iconClass} aria-hidden={true} />
    </span>
  );
}
