import type { CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Trophy } from "lucide-react";
import Link from "next/link";
import { pageMetadata, siteConfig } from "@/config/site";
import { certifications, studies } from "@/lib/data";
import "../archive.css";

export const metadata = pageMetadata("/academics", "Academics", "Computer science at the University of Cape Coast, research interests, coursework, awards and certificates.");

const interests = [
  ["AI systems", "Reliable large language models, AI agents and software engineering for AI-powered systems."],
  ["Search & data", "Information retrieval, semantic search, data management and natural-language interfaces to data."],
  ["Applied computing", "Machine learning, natural language processing, embedded systems, the Internet of Things and human-computer interaction."],
];

export default function Academics() {
  const bus = studies.find(study => study.id === "bus");
  return (
    <div className="archive">
      <header className="archive-head">
        <span className="caption">Education / Ghana</span>
        <h1>Academics<span>.</span></h1>
      </header>
      <section className="degree">
        <div className="degree-head">
          <div>
            <div className="caption">Oct 2019 – Dec 2023</div>
            <h2>B.Sc. Computer Science</h2>
          </div>
          <p>University of Cape Coast, Ghana</p>
        </div>
        <div className="years" aria-hidden>
          {[2020, 2021, 2022, 2023].map((year, i) => <span key={year} style={{ "--m": 3 + i * 12 } as CSSProperties}>{year}</span>)}
        </div>
        <div className="degree-project">
          <div>
            <div className="caption">Final-year team project · 2023</div>
            <h3>Bus Tracking System</h3>
          </div>
          <p>We built a live map so students could see where campus buses were. GPS devices sent positions over LoRaWAN to a Raspberry Pi gateway, then to a Node.js server and a React map.</p>
          {bus?.href && <a className="archive-link" href={bus.href}>View project code <ArrowUpRight size={17} /></a>}
        </div>
      </section>
      <section>
        <h2>Research interests</h2>
        <div className="interests">
          {interests.map(([title, text], i) => (
            <article key={title}>
              <span className="caption">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <details>
          <summary>Coursework</summary>
          <p>Algorithms, Data Structures, Software Engineering, Computer Architecture, Embedded Systems, Computer Networks, Cybersecurity, Research Methods, Discrete Mathematics, Numerical Analysis and Advanced Calculus I.</p>
        </details>
      </section>
      <section>
        <h2>Awards</h2>
        <ul className="awards">
          {["Most Outstanding Club Lead", "Best Developer"].map(name => (
            <li key={name}><Trophy aria-hidden /><div><strong>{name}</strong><p>CITSA, University of Cape Coast · Sep 2023</p></div></li>
          ))}
          <li><Trophy aria-hidden /><div><strong>Top Contributor · Google Crowdsource #Vocalize</strong><p>Mar 2022 · I reached level 13 with 3,381 contributions labelling and validating training data. I also donated voice recordings to improve speech recognition.</p></div></li>
        </ul>
      </section>
      <section>
        <h2>Coursera certificates</h2>
        {certifications.map(([course, issuer, date, id]) => (
          <a className="credential" key={id} href={`https://coursera.org/verify/${id}`}>
            <BookOpen aria-hidden /><div><strong>{course}</strong><p>{issuer} · {date}</p></div><ArrowUpRight size={20} aria-hidden />
          </a>
        ))}
      </section>
      <section>
        <h2>Leadership &amp; writing</h2>
        <p>As Google Developer Student Club Lead, I organised 10+ workshops and led a hackathon. I later hosted events as a Microsoft Learn Gold Student Ambassador.</p>
        <p>Since May 2021, I’ve written 10+ technical articles with 7,000+ views and 200+ followers. Find my work on <a href={siteConfig.links.blog}>DEV</a> and <a href={siteConfig.links.daily}>daily.dev</a>.</p>
        <Link href="/memo" className="archive-link">Community &amp; articles <ArrowUpRight size={17} /></Link>
      </section>
    </div>
  );
}
