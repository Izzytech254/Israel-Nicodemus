'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, GitFork, Share2, Star, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';
import ResilientImage from './ResilientImage';

const STARRED_KEY = 'izzytech254:starred-projects';
const STARRED_EVENT = 'izzytech254-starred-change';
const EMPTY_STARRED: string[] = [];
let cachedRawStarred: string | null = null;
let cachedParsedStarred: string[] = EMPTY_STARRED;

function getStarredSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_STARRED;
  try {
    const raw = window.localStorage.getItem(STARRED_KEY);
    if (raw === cachedRawStarred) return cachedParsedStarred;
    cachedRawStarred = raw;
    const parsed = raw ? JSON.parse(raw) : [];
    cachedParsedStarred = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : EMPTY_STARRED;
    return cachedParsedStarred;
  } catch {
    return EMPTY_STARRED;
  }
}

function subscribeStarred(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener('storage', callback);
  window.addEventListener(STARRED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STARRED_EVENT, callback);
  };
}

function toggleProjectStar(projectId: string) {
  if (typeof window === 'undefined') return;
  try {
    const current = getStarredSnapshot();
    const next = current.includes(projectId)
      ? current.filter((id) => id !== projectId)
      : [...current, projectId];
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STARRED_KEY, serialized);
    cachedRawStarred = serialized;
    cachedParsedStarred = next;
    window.dispatchEvent(new Event(STARRED_EVENT));
  } catch {
    // Ignore storage errors
  }
}

async function copyTextFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

interface ProjectCardProps {
  project: ProjectItem;
  isPinned: boolean;
  isStarred: boolean;
  onTogglePin: () => void;
  onToggleStar: () => void;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  isPinned,
  isStarred,
  onTogglePin,
  onToggleStar,
  reducedMotion,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [shareStatus, setShareStatus] = useState<'idle' | 'shared' | 'copied'>('idle');

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotion || isPinned) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rotY = ((px - 50) / 50) * 5;
    const rotX = -((py - 50) / 50) * 5;
    gsap.to(el, {
      rotateX: rotX,
      rotateY: rotY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    if (reducedMotion || !cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  const handleShare = async () => {
    const shareUrl =
      project.homepage && project.homepage.startsWith('http')
        ? project.homepage
        : project.url.startsWith('http')
          ? project.url
          : window.location.href;

    let status: 'shared' | 'copied' = 'copied';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${project.name} — Israel K. Nicodemus (@izzytech254)`,
          text: project.description,
          url: shareUrl,
        });
        status = 'shared';
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const ok = await copyTextFallback(shareUrl);
        if (!ok) return;
      }
    } else {
      const ok = await copyTextFallback(shareUrl);
      if (!ok) return;
    }

    setShareStatus(status);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareStatus('idle'), 2000);
  };

  const displayStars = project.stars + (isStarred ? 1 : 0);

  return (
    <motion.div
      layout
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card group relative border-t pt-6 pb-8 transition-colors will-change-transform ${
        isPinned
          ? 'md:col-span-2 lg:col-span-2 border-[#2563eb]'
          : 'border-slate-200 hover:border-[#2563eb]'
      }`}
    >
      <div className="flex h-full flex-col justify-between bg-transparent">
        <button
          type="button"
          onClick={onTogglePin}
          data-cursor="pointer"
          className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
            <ResilientImage
              src={project.previewImage}
              alt={`${project.name} repository preview`}
              title={project.name}
              sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 400px"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="anime-speed-streak pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-[#2563eb] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-[#10b981] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between pt-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                <span className="text-[#2563eb] font-medium">{project.language}</span>
                <span className="text-[#059669] font-medium">
                  {isPinned ? 'Pinned' : 'Inspect'}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#2563eb] transition-colors">
                {project.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
            </div>
          </div>
        </button>

        {/* Interactive Star, Fork & Share Bar (sibling outside toggle button for valid HTML) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 font-mono text-xs text-slate-500">
          <div className="flex items-center gap-3 sm:gap-4 tabular-nums">
            <button
              type="button"
              onClick={onToggleStar}
              aria-pressed={isStarred}
              aria-label={isStarred ? `Unstar ${project.name}` : `Star ${project.name}`}
              title={isStarred ? 'Starred' : 'Star repository'}
              data-cursor="pointer"
              className={`inline-flex items-center gap-1.5 rounded py-1 pr-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                isStarred ? 'text-[#059669] font-semibold' : 'text-slate-600 hover:text-[#059669]'
              }`}
            >
              <Star
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isStarred ? 'fill-[#059669] text-[#059669] scale-110' : 'text-[#059669]'
                }`}
                aria-hidden="true"
              />
              <span>{displayStars}</span>
            </button>

            {project.url.startsWith('http') ? (
              <a
                href={`${project.url}/fork`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Fork ${project.name} on GitHub`}
                title="Fork on GitHub"
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 py-1 text-slate-500 hover:text-[#2563eb] transition-colors"
              >
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.forks}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {project.forks}
              </span>
            )}

            <button
              type="button"
              onClick={handleShare}
              aria-label={`Share ${project.name}`}
              title="Share project link"
              data-cursor="pointer"
              className={`inline-flex items-center gap-1.5 rounded py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                shareStatus !== 'idle'
                  ? 'text-[#059669] font-semibold'
                  : 'text-slate-600 hover:text-[#2563eb]'
              }`}
            >
              {shareStatus !== 'idle' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  <span>{shareStatus === 'shared' ? 'Shared' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
          <span className="tabular-nums text-slate-400">{project.updatedAt}</span>
        </div>

        {/* Pinned Expanding Detail Panel — Unboxed Hairline Extension */}
        <AnimatePresence initial={false}>
          {isPinned ? (
            <motion.div
              key="pinned-detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[#2563eb]/30 mt-5 pt-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[#2563eb] font-medium">
                      Architecture &amp; Notes
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {project.details}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onTogglePin}
                    aria-label={`Collapse ${project.name} details`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-slate-500 hover:text-[#2563eb] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-xs text-slate-500">
                    {project.topics.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    {project.homepage && project.homepage.startsWith('http') ? (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live deployment for ${project.name}`}
                        data-cursor="pointer"
                        className="group/link relative inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#059669] py-1"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#2563eb] transition-transform duration-300 group-hover/link:scale-x-100"
                        />
                      </a>
                    ) : null}
                    {project.url.startsWith('http') ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.name} repository by Israel Nicodemus on GitHub`}
                        data-cursor="pointer"
                        className="group/link relative inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2563eb] py-1"
                      >
                        <span>Open on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#059669] transition-transform duration-300 group-hover/link:scale-x-100"
                        />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-slate-400">
                        Repo link: {project.url}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection({
  initialProjects,
  initialSource,
  isStandalonePage = false,
}: {
  initialProjects: ProjectItem[];
  initialSource: 'github' | 'fallback';
  isStandalonePage?: boolean;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [source, setSource] = useState<'github' | 'fallback'>(initialSource);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const starredIds = useSyncExternalStore(
    subscribeStarred,
    getStarredSnapshot,
    () => EMPTY_STARRED
  );

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.projects?.length) {
          setProjects(data.projects);
          setSource(data.source);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const cards = grid.querySelectorAll('.project-card');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [reducedMotion, projects.length]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white/35 py-20 sm:py-28 lg:py-32 px-5 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
              04 · Featured Projects
            </p>
            <MaskedHeading
              lines={['Selected repositories', 'from @izzytech254.']}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
            />
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex flex-wrap items-center gap-5">
              {!isStandalonePage ? (
                <Link
                  href="/projects"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2563eb] hover:text-[#059669] py-1 transition-colors"
                >
                  <span>Dedicated Projects Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
              <a
                href="https://github.com/Izzytech254"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Israel Nicodemus (@izzytech254) on GitHub"
                data-cursor="pointer"
                className="group relative inline-flex items-center gap-1.5 font-mono text-xs text-slate-900 hover:text-[#2563eb] py-1 transition-colors"
              >
                <span>github.com/Izzytech254</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#2563eb] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              {source === 'github'
                ? 'Synced live from GitHub API'
                : 'Curated repository archive'}
            </span>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isPinned={pinnedId === project.id}
              isStarred={starredIds.includes(project.id)}
              onTogglePin={() =>
                setPinnedId((prev) => (prev === project.id ? null : project.id))
              }
              onToggleStar={() => toggleProjectStar(project.id)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
