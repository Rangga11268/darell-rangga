import { NextResponse } from "next/server";
import fallbackContributions from "@/app/data/github-contributions.json";

// Revalidate every 1 hour (ISR)
export const revalidate = 3600;

interface GithubEvent {
  type: string;
  repo: { name: string };
  payload: { commits?: Array<{ message: string }>; action?: string };
  created_at: string;
}

interface GithubRepo {
  name: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  description: string | null;
  html_url: string;
  topics: string[];
  fork: boolean;
}

const GITHUB_HEADERS: Record<string, string> = {
  "X-GitHub-Api-Version": "2022-11-28",
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const EVENT_LABELS: Record<string, string> = {
  PushEvent: "Pushed to",
  CreateEvent: "Created",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  IssuesEvent: "Opened issue in",
  PullRequestEvent: "Opened PR in",
  DeleteEvent: "Deleted branch in",
  ReleaseEvent: "Released",
};

export async function GET() {
  try {
    const [userRes, eventsRes, reposRes, contribRes] = await Promise.all([
      fetch("https://api.github.com/users/Rangga11268", {
        headers: GITHUB_HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/Rangga11268/events?per_page=30", {
        headers: GITHUB_HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch(
        "https://api.github.com/users/Rangga11268/repos?per_page=100&sort=updated",
        { headers: GITHUB_HEADERS, next: { revalidate: 3600 } },
      ),
      fetch("https://github-contributions-api.jogruber.de/v4/Rangga11268?y=last", {
        next: { revalidate: 3600 },
      }).catch(() => null),
    ]);

    const [userData, eventsData, reposData] = await Promise.all([
      userRes.ok ? userRes.json() : Promise.resolve({}),
      eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
      reposRes.ok ? reposRes.json() : Promise.resolve([]),
    ]);

    let contributionsData: {
      total: number;
      contributions: Array<{ date: string; count: number; level: number }>;
      isLive?: boolean;
    } = {
      total: fallbackContributions.total,
      contributions: fallbackContributions.contributions,
      isLive: false,
    };

    if (contribRes && contribRes.ok) {
      const parsed = await contribRes.json().catch(() => null);
      if (parsed && Array.isArray(parsed.contributions) && parsed.contributions.length > 0) {
        const totalLastYear =
          typeof parsed.total?.lastYear === "number"
            ? parsed.total.lastYear
            : parsed.contributions.reduce(
                (sum: number, item: { count?: number }) => sum + (item.count ?? 0),
                0,
              );
        contributionsData = {
          total: totalLastYear,
          contributions: parsed.contributions,
          isLive: true,
        };
      }
    }

    // Activity feed — deduplicate by repo, max 5 distinct events
    const seen = new Set<string>();
    const activityFeed: {
      type: string;
      label: string;
      repo: string;
      message?: string;
      date: string;
    }[] = [];

    if (Array.isArray(eventsData)) {
      for (const e of eventsData as GithubEvent[]) {
        const key = `${e.type}:${e.repo.name}`;
        if (seen.has(key)) continue;
        seen.add(key);
        activityFeed.push({
          type: e.type,
          label: EVENT_LABELS[e.type] ?? e.type.replace("Event", ""),
          repo: e.repo.name,
          message: e.payload?.commits?.[0]?.message,
          date: e.created_at,
        });
        if (activityFeed.length >= 5) break;
      }
    }

    // Repos stats
    const LANGUAGE_COLORS: Record<string, string> = {
      TypeScript: "#3178c6",
      JavaScript: "#f1e05a",
      Python: "#3572A5",
      HTML: "#e34c26",
      CSS: "#563d7c",
      Vue: "#41b883",
      PHP: "#4F5D95",
      Java: "#b07219",
      Shell: "#89e051",
      Dart: "#00B4AB",
      "Jupyter Notebook": "#DA5B0B",
    };

    const langCounts: Record<string, number> = {};
    let totalLang = 0;
    let totalStars = 0;
    let totalForks = 0;

    if (Array.isArray(reposData)) {
      reposData.forEach((repo: GithubRepo) => {
        if (!repo.fork) {
          totalStars += repo.stargazers_count;
          totalForks += repo.forks_count;
        }
        if (repo.language) {
          langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          totalLang++;
        }
      });
    }

    const topLanguages = Object.entries(langCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percentage: ((count / totalLang) * 100).toFixed(1),
        color: LANGUAGE_COLORS[name] || "#8b8b8b",
      }));

    const EXCLUDED_REPOS = new Set([
      "Rangga11268",
      "darell-rangga",
      "md-to-pdf-converter",
      "md2cv-pdf-server",
      "tokoOnlineWp2Smt3",
      "Blog-Website-PHP-Native",
      "frontend-perpustakaan",
      "pet-loft-web",
      "Xolvon",
    ]);

    // Top repos (non-fork, worthy), sorted by stars then forks
    const topRepos = Array.isArray(reposData)
      ? (reposData as GithubRepo[])
          .filter((r) => !r.fork && !EXCLUDED_REPOS.has(r.name))
          .sort(
            (a, b) =>
              b.stargazers_count - a.stargazers_count ||
              b.forks_count - a.forks_count,
          )
          .slice(0, 3)
          .map((r) => ({
            name: r.name,
            stars: r.stargazers_count,
            forks: r.forks_count,
            description: r.description,
            url: r.html_url,
            language: r.language,
            languageColor: LANGUAGE_COLORS[r.language ?? ""] || "#8b8b8b",
          }))
      : [];

    return NextResponse.json({
      user: {
        login: userData.login,
        name: userData.name,
        bio: userData.bio,
        avatar_url: userData.avatar_url,
        html_url: userData.html_url,
        public_repos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
        location: userData.location,
      },
      totalStars,
      totalForks,
      activityFeed,
      topLanguages,
      topRepos,
      contributions: contributionsData,
    });
  } catch (error) {
    console.error("GitHub API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch GitHub data" },
      { status: 500 },
    );
  }
}
