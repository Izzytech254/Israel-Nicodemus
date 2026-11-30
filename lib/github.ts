import { PORTFOLIO_DATA, type ProjectItem } from '@/data/portfolio';

interface GitHubRepoApi {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  homepage: string | null;
  topics?: string[];
  pushed_at: string;
}

const MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatPushedDate(iso: string | undefined, fallback: string): string {
  if (!iso) return fallback;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return MONTH_FORMATTER.format(parsed);
}

function repoKeyFromUrl(url: string): string | null {
  const match = url.match(/github\.com\/([^/]+\/[^/?#]+)/i);
  return match ? match[1].toLowerCase() : null;
}

export async function getGitHubProjects(): Promise<{
  source: 'github' | 'fallback';
  projects: ProjectItem[];
}> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'izzytech254-portfolio',
  };

  try {
    const [userReposRes, healthLensRes] = await Promise.all([
      fetch('https://api.github.com/users/Izzytech254/repos?sort=updated&per_page=100', {
        headers,
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(4500),
      }),
      fetch('https://api.github.com/repos/dhecaptain/HealthLens', {
        headers,
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(4500),
      }).catch(() => null),
    ]);

    if (!userReposRes.ok) {
      return { source: 'fallback', projects: PORTFOLIO_DATA.fallbackProjects };
    }

    const userRepos = (await userReposRes.json()) as GitHubRepoApi[];
    const repoMap = new Map<string, GitHubRepoApi>();

    for (const repo of userRepos) {
      if (repo.full_name) {
        repoMap.set(repo.full_name.toLowerCase(), repo);
      }
    }

    if (healthLensRes && healthLensRes.ok) {
      const hl = (await healthLensRes.json()) as GitHubRepoApi;
      if (hl.full_name) {
        repoMap.set(hl.full_name.toLowerCase(), hl);
      }
    }

    const merged = PORTFOLIO_DATA.fallbackProjects.map((base) => {
      const key = repoKeyFromUrl(base.url);
      const live = key ? repoMap.get(key) : undefined;
      if (!live) return base;

      return {
        ...base,
        url: live.html_url || base.url,
        language: live.language || base.language,
        stars: typeof live.stargazers_count === 'number' ? live.stargazers_count : base.stars,
        forks: typeof live.forks_count === 'number' ? live.forks_count : base.forks,
        homepage:
          live.homepage && live.homepage.trim().startsWith('http')
            ? live.homepage.trim()
            : base.homepage,
        topics:
          Array.isArray(live.topics) && live.topics.length > 0 ? live.topics : base.topics,
        updatedAt: formatPushedDate(live.pushed_at, base.updatedAt),
        description:
          live.description && live.description.trim().length > 20
            ? live.description.trim()
            : base.description,
      };
    });

    return {
      source: 'github',
      projects: merged,
    };
  } catch {
    return {
      source: 'fallback',
      projects: PORTFOLIO_DATA.fallbackProjects,
    };
  }
}
