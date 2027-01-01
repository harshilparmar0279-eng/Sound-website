import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type CounterSource = "upstash" | "github" | "local";

const REDIS_KEY = "mc_total_downloads";
const THROTTLE_COOKIE = "mc_dl_throttle";
const LOCAL_FALLBACK_START = 1420;

declare global {
  var __mcLocalDownloadCount: number | undefined;
}

function getLocalCount(): number {
  if (typeof globalThis.__mcLocalDownloadCount !== "number") {
    globalThis.__mcLocalDownloadCount = LOCAL_FALLBACK_START;
  }
  return globalThis.__mcLocalDownloadCount;
}

function hasUpstashConfig(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() &&
      process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  );
}

async function fetchUpstash(
  commandPath: string,
  method: "GET" | "POST" = "GET"
): Promise<number | null> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!baseUrl || !token) return null;

  const response = await fetch(`${baseUrl}/${commandPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Upstash REST error: ${response.status}`);
  }

  const data = (await response.json()) as { result?: string | number | null };
  if (data.result === null || data.result === undefined) {
    return 0;
  }
  const parsed = Number(data.result);
  return Number.isFinite(parsed) ? parsed : 0;
}

interface GitHubReleaseAsset {
  download_count?: number;
}

interface GitHubRelease {
  assets?: GitHubReleaseAsset[];
}

async function fetchGithubDownloadsCount(repo: string): Promise<number> {
  const cleanRepo = repo.trim().replace(/^\/+|\/+$/g, "");
  const response = await fetch(
    `https://api.github.com/repos/${cleanRepo}/releases?per_page=30`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "music-companion-landing",
      },
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub Releases error: ${response.status}`);
  }

  const releases = (await response.json()) as GitHubRelease[];
  return releases.reduce((total, release) => {
    const releaseDownloads = (release.assets ?? []).reduce(
      (sum, asset) => sum + (Number(asset.download_count) || 0),
      0
    );
    return total + releaseDownloads;
  }, 0);
}

async function readCurrentCount(): Promise<{
  count: number;
  source: CounterSource;
}> {
  if (hasUpstashConfig()) {
    try {
      const value = await fetchUpstash(`get/${REDIS_KEY}`, "GET");
      if (value !== null) {
        return { count: value, source: "upstash" };
      }
    } catch {
      // Fall through cleanly to GitHub or local fallback
    }
  }

  const githubRepo = process.env.GITHUB_RELEASES_REPO?.trim();
  if (githubRepo) {
    try {
      const count = await fetchGithubDownloadsCount(githubRepo);
      return { count, source: "github" };
    } catch {
      // Fall through to local fallback
    }
  }

  return { count: getLocalCount(), source: "local" };
}

export async function GET() {
  const { count, source } = await readCurrentCount();

  const headers: HeadersInit =
    source === "github"
      ? { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" }
      : { "Cache-Control": "no-store, max-age=0" };

  return NextResponse.json({ count, source }, { status: 200, headers });
}

export async function POST(request: NextRequest) {
  const throttled = Boolean(request.cookies.get(THROTTLE_COOKIE)?.value);

  if (throttled) {
    const current = await readCurrentCount();
    return NextResponse.json(
      { count: current.count, source: current.source, throttled: true },
      { status: 200 }
    );
  }

  let count: number;
  let source: CounterSource;

  if (hasUpstashConfig()) {
    try {
      const incremented = await fetchUpstash(`incr/${REDIS_KEY}`, "POST");
      count = incremented ?? 1;
      source = "upstash";
    } catch {
      globalThis.__mcLocalDownloadCount = getLocalCount() + 1;
      count = globalThis.__mcLocalDownloadCount;
      source = "local";
    }
  } else {
    globalThis.__mcLocalDownloadCount = getLocalCount() + 1;
    count = globalThis.__mcLocalDownloadCount;
    source = "local";
  }

  const response = NextResponse.json({ count, source }, { status: 200 });
  response.cookies.set(THROTTLE_COOKIE, "1", {
    maxAge: 5,
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return response;
}
