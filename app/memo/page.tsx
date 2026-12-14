import { ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { pageMetadata, siteConfig } from "@/config/site";

export const metadata = pageMetadata("/memo", "Community & writing", "Developer workshops, technical articles and a photo journal from my work with student communities in Ghana.");

const articles = [
  ["Aug 2024", "From Zero to Chrome Hero: How to Build and Launch Your Own Browser Extension", "from-zero-to-chrome-hero-how-to-build-and-launch-your-own-browser-extension-5ba8"],
  ["Jun 2024", "What is this weird CSS Syntax?", "what-is-this-weird-css-syntax-44ki"],
  ["Dec 2022", "Spin up a full text editor in your browser with GitHub Codespaces", "spin-up-a-full-text-editor-in-your-browser-with-github-codespaces-17am"],
];

export default function MemoPage() {
  return (
    <>
      <header className="intro">
        <div className="kicker">03 / Community</div>
        <h1>Learning together<span className="ink">.</span></h1>
        <p>As a Google Developer Student Club lead, I helped 100+ students get hands-on with web, mobile and cloud development.</p>
      </header>
      <section aria-labelledby="journal">
        <div className="bar">
          <h2 id="journal" className="kicker">Photo journal</h2>
          <span className="kicker gallery-count">13 photos</span>
        </div>
        <Gallery />
      </section>
      <section className="block-section">
        <h2 className="mb-4">On campus</h2>
        <div className="list-row">
          <span className="kicker">Jul 2022 – 2024</span>
          <div><h3>Microsoft Learn Gold Student Ambassador</h3><p>I hosted technical events with other ambassadors. Several attendees went on to join the programme.</p></div>
        </div>
        <div className="list-row">
          <span className="kicker">Aug 2021 – Jul 2022</span>
          <div><h3>Google Developer Student Club Lead</h3><p>I organised 10+ workshops on UX, web development and cybersecurity, and led a hackathon where teams built apps for student life.</p></div>
        </div>
      </section>
      <section className="block-section">
        <div className="bar">
          <h2>Writing</h2>
          <a href={siteConfig.links.blog} className="more">All posts on DEV <ArrowUpRight /></a>
        </div>
        <p className="mb-4 max-w-2xl">Since May 2021, my 10+ technical articles have attracted 7,000+ views and 200+ followers. I’ve been a featured writer on daily.dev and had my work featured in a developer newsletter.</p>
        {articles.map(([date, title, slug]) => (
          <a key={slug} className="list-row" href={`${siteConfig.links.blog}/${slug}`}>
            <span className="kicker">{date}</span>
            <strong>{title} <ArrowUpRight className="inline" size={18} /></strong>
          </a>
        ))}
      </section>
    </>
  );
}
