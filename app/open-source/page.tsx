import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { pageMetadata } from "@/config/site";
import { getOpenSource, type PullRequest } from "@/lib/github";
import "../archive.css";

export const revalidate = 3600;
export const metadata = pageMetadata("/open-source", "Open source", "Seth Addo’s open source contributions, including WordPress, Pylint, rust-anything and Animata.");

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Accra" });

function Changes({ items }: { items: PullRequest[] }) {
  return (
    <ul className="changes">
      {items.map(({ repo, number, highlight, change, status }) => {
        const Icon = status === "open" ? GitPullRequest : GitMerge;
        return (
          <li key={`${repo}/${number}`}>
            <a href={`https://github.com/${repo}/pull/${number}`}>
              <span className="state"><Icon size={16} aria-hidden />{status === "open" ? "In review" : "Merged"}</span>
              <div>
                <strong>{highlight ?? repo} <span className="ref">#{number}</span></strong>
                <p>{change}</p>
              </div>
              <ArrowUpRight aria-hidden size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default async function OpenSource() {
  const { highlights, inReview, moreMerged, counts, updated } = await getOpenSource();
  return (
    <div className="archive">
      <header className="archive-head">
        <span className="caption">GitHub / seths10 · Updated {day.format(updated)}</span>
        <h1>Open source<span>.</span></h1>
        <div className="counts">
          <a href="#merged"><GitMerge size={17} />{counts.merged} merged</a>
          <a href="#review"><GitPullRequest size={17} />{counts.inReview} in review</a>
        </div>
      </header>
      <section id="merged">
        <h2>Highlights</h2>
        <Changes items={highlights} />
      </section>
      {inReview.length > 0 && (
        <section id="review">
          <h2>In review</h2>
          <Changes items={inReview} />
        </section>
      )}
      {moreMerged.length > 0 && (
        <section>
          <h2>More merged work</h2>
          <Changes items={moreMerged} />
        </section>
      )}
    </div>
  );
}
