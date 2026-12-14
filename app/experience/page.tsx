import { experiences, skills } from "@/lib/data";
import { pageMetadata } from "@/config/site";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata("/experience", "Experience", "My work co-founding MySapienta, Antipodean Labs / MCB and earlier teams, plus my computer science degree, skills, awards and certifications.");

export default function ExperiencePage() {
  return (
    <>
      <header className="intro">
        <div className="kicker">02 / Career</div>
        <h1>Experience<span className="ink">.</span></h1>
        <p>My first engineering internship involved drawing office floor plans in SVG. Today I build AI tools for schools, researchers and investors.</p>
      </header>
      <section className="border-t border-[var(--rule)]">
        <h2 className="sr-only">Work history</h2>
        {experiences.map(job => (
          <article key={job.id} className="list-row">
            <div>
              <span className="kicker">{job.joinDate} – {job.present ? "Present" : job.exitDate}</span>
              <p className="mt-1 text-sm">{job.location}</p>
            </div>
            <div>
              <h3>{job.companyOrOrganization}</h3>
              <strong className="mb-3 block">{job.position}</strong>
              {job.achievements?.map(item => <p key={item}>{item}</p>)}
            </div>
          </article>
        ))}
      </section>
      <section className="block-section">
        <h2 className="mb-4">Skills</h2>
        <dl>
          {Object.entries(skills).map(([group, list]) => (
            <div className="list-row" key={group}><dt>{group}</dt><dd>{list}</dd></div>
          ))}
        </dl>
      </section>
      <section className="block-section">
        <h2 className="mb-4">Education</h2>
        <div className="list-row">
          <span className="kicker">Oct 2019 – Dec 2023</span>
          <div>
            <h3>University of Cape Coast</h3>
            <p>B.Sc. Computer Science · Cape Coast, Ghana</p>
            <p>Final-year team project: <Link href="/projects#bus">Campus bus tracker</Link></p>
            <Link className="more" href="/academics">Academics, awards &amp; certificates <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
