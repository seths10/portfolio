import { ossConfig, merged, inReview, type Contribution } from "./contributions";

export type PullRequest = Contribution & { status: "merged" | "open"; date?: string };

export type OpenSource = {
  highlights: PullRequest[];
  inReview: PullRequest[];
  moreMerged: PullRequest[];
  counts: { merged: number; inReview: number };
  updated: Date;
};

type SearchItem = {
  number: number;
  title: string;
  state: string;
  draft?: boolean;
  created_at: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
};

const DAY = 60 * 60 * 24;
const key = (repo: string, number: number) => `${repo}#${number}`.toLowerCase();
const notes = new Map([...merged, ...inReview].map(item => [key(item.repo, item.number), item]));
const featured = ossConfig.highlights.map(url => {
  const [, owner, repo, , number] = new URL(url).pathname.split("/");
  return key(`${owner}/${repo}`, Number(number));
});

function arrange(items: PullRequest[], updated: Date): OpenSource {
  const byKey = new Map(items.map(item => [key(item.repo, item.number), item]));
  const rest = items.filter(item => !featured.includes(key(item.repo, item.number)));
  return {
    highlights: featured.flatMap(k => byKey.get(k) ?? []),
    inReview: rest.filter(item => item.status === "open"),
    moreMerged: rest.filter(item => item.status === "merged"),
    counts: {
      merged: items.filter(item => item.status === "merged").length,
      inReview: items.filter(item => item.status === "open").length,
    },
    updated,
  };
}

function fallback() {
  return arrange(
    [...merged.map(item => ({ ...item, status: "merged" as const })), ...inReview.map(item => ({ ...item, status: "open" as const }))],
    new Date(`${ossConfig.snapshotDate}T12:00:00Z`),
  );
}

async function search() {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-open-source" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const q = encodeURIComponent(`is:pr is:public author:${ossConfig.author} -user:${ossConfig.author}`);
  const items: SearchItem[] = [];
  let date = "";
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=100&page=${page}`, {
      headers,
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data: { total_count: number; incomplete_results: boolean; items: SearchItem[] } = await res.json();
    if (data.incomplete_results) return null;
    items.push(...data.items);
    date ||= res.headers.get("date") ?? "";
    if (items.length >= data.total_count || data.items.length < 100) break;
  }
  return { items, date };
}

export async function getOpenSource(): Promise<OpenSource> {
  try {
    const result = await search();
    if (!result) return fallback();
    const owners = new Set(ossConfig.excludedOwners.map(owner => owner.toLowerCase()));
    const repos = new Set(ossConfig.excludedRepos.map(repo => repo.toLowerCase()));
    const items = result.items
      .flatMap((item): PullRequest[] => {
        const repo = item.repository_url.split("/repos/")[1];
        const mergedAt = item.pull_request?.merged_at;
        const status = mergedAt ? "merged" : item.state === "open" && !item.draft ? "open" : null;
        if (!repo || !status || owners.has(repo.split("/")[0].toLowerCase()) || repos.has(repo.toLowerCase())) return [];
        const note = notes.get(key(repo, item.number));
        return [{ repo, number: item.number, status, change: note?.change ?? item.title, highlight: note?.highlight, date: mergedAt ?? item.created_at }];
      })
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
    if (!items.length) return fallback();
    const updated = new Date(result.date);
    return arrange(items, isNaN(updated.getTime()) ? new Date() : updated);
  } catch {
    return fallback();
  }
}
