'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  controls?: boolean;
  sizes?: string;
  quality?: number;
}

const VIDEO_EXT_RE = /\.(mp4|webm|mov)(\?.*)?$/i;

export default function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
  controls = false,
  sizes = '(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 520px',
  quality = 90,
}: ResilientImageProps) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const hasError = !src || erroredSrc === src;
  const isVideo = Boolean(src && VIDEO_EXT_RE.test(src));

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-slate-100 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.08),_transparent_65%)] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-xs">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="max-w-xs space-y-1">
          <p className="font-mono text-xs text-slate-500">Image unavailable</p>
          {title ? (
            <p className="text-sm font-medium text-slate-800 line-clamp-2">{title}</p>
          ) : null}
        </div>
      </div>
    );
  }

  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted={!controls}
        controls={controls}
        playsInline
        preload="metadata"
        aria-label={alt}
        onError={() => setErroredSrc(src)}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      priority={loading === 'eager'}
      loading={loading === 'eager' ? undefined : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setErroredSrc(src)}
      className={className}
    />
  );
}
