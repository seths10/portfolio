import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { pageMetadata } from "@/config/site";
import { Contribution, merged, inReview } from "@/lib/contributions";
import "../archive.css";

export const metadata = pageMetadata("/open-source", "Open source", "Seth Addo’s open source contributions, including WordPress, Pylint, rust-anything and Animata.");

function Changes({ items, pending = false }: { items: Contribution[]; pending?: boolean }) {
  const Icon = pending ? GitPullRequest : GitMerge;
  return (
    <ul className="changes">
      {items.map(({ repo, number, highlight, change }) => (
        <li key={`${repo}/${number}`}>
          <a href={`https://github.com/${repo}/pull/${number}`}>
            <span className="state"><Icon size={16} aria-hidden />{pending ? "In review" : "Merged"}</span>
            <div>
              <strong>{highlight ?? repo} <span className="ref">#{number}</span></strong>
              <p>{change}</p>
            </div>
            <ArrowUpRight aria-hidden size={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function OpenSource() {
  return (
    <div className="archive">
      <header className="archive-head">
        <span className="caption">GitHub / seths10 · 14 Dec 2026</span>
        <h1>Open source<span>.</span></h1>
        <div className="counts">
          <a href="#merged"><GitMerge size={17} />{merged.length} merged</a>
          <a href="#review"><GitPullRequest size={17} />{inReview.length} in review</a>
        </div>
      </header>
      <section id="merged">
        <h2>Highlights</h2>
        <Changes items={merged.filter(item => item.highlight)} />
      </section>
      <section id="review">
        <h2>In review</h2>
        <Changes items={inReview} pending />
      </section>
      <section>
        <h2>More merged work</h2>
        <Changes items={merged.filter(item => !item.highlight)} />
      </section>
    </div>
  );
}
