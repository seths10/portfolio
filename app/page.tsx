import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Portrait } from "@/components/illustrations";
import { Platform } from "@/components/platform";
import { Studies } from "@/components/studies";
import { pageMetadata, siteConfig } from "@/config/site";
import { experiences } from "@/lib/data";
import { getOpenSource } from "@/lib/github";

export const revalidate = 3600;
export const metadata = pageMetadata("/", "Seth Addo | Software engineer & co-founder", siteConfig.description);

export default async function Home() {
  const { counts } = await getOpenSource();
  return (
    <>
      <section className="hero">
        <div>
          <div className="kicker"><MapPin size={15} aria-hidden /> Accra, Ghana</div>
          <h1>Seth Addo<span className="ink">.</span></h1>
          <p className="role">Software engineer &amp; co-founder</p>
          <p className="bio">I co-founded MySapienta, a school management platform for Ghana, and build AI research tools at Antipodean Labs / MCB.</p>
          <div className="links">
            <a className="pill" href="#work">View work <ArrowDown /></a>
            <a href={siteConfig.links.github}>GitHub <ArrowUpRight /></a>
            <a href={siteConfig.links.linkedin}>LinkedIn <ArrowUpRight /></a>
          </div>
        </div>
        <Portrait />
      </section>
      <section id="work" className="scroll-mt-6">
        <div className="bar">
          <h2>Selected work</h2>
          <Link className="more" href="/projects">All projects <ArrowRight /></Link>
        </div>
        <Platform compact />
        <Studies />
      </section>
      <section className="block-section">
        <div className="bar">
          <h2>Open source</h2>
          <Link className="more" href="/open-source">All contributions <ArrowRight /></Link>
        </div>
        <p>{counts.merged} merged pull requests and {counts.inReview} in review, including work on WordPress, Pylint and rust-anything.</p>
      </section>
      <section className="block-section">
        <div className="bar">
          <h2>Currently</h2>
          <Link className="more" href="/experience">Full experience <ArrowRight /></Link>
        </div>
        {experiences.filter(job => job.present).map(job => (
          <div key={job.id} className="list-row">
            <span className="kicker">{job.joinDate} – Present</span>
            <div><h3>{job.companyOrOrganization}</h3><p>{job.position}</p></div>
          </div>
        ))}
      </section>
      <section className="block-section">
        <div className="bar">
          <h2>Academics</h2>
          <Link className="more" href="/academics">Research &amp; awards <ArrowRight /></Link>
        </div>
        <p>I studied computer science at the University of Cape Coast, where my team built a live campus bus tracker.</p>
      </section>
      <section className="block-section">
        <div className="bar">
          <h2>Beyond the code</h2>
          <Link className="more" href="/memo">Community &amp; writing <ArrowRight /></Link>
        </div>
        <p className="mb-6 max-w-2xl text-lg">At the University of Cape Coast, I led hands-on workshops for over 100 students. I also write about building things for the web.</p>
        <div className="grid grid-cols-3 gap-2 sm:gap-5">
          {[[1, "Workshop group in a lecture hall"], [11, "Students working together on laptops"], [5, "A technical session in a classroom"]].map(([id, alt]) => (
            <Image key={id} className="aspect-[4/3] w-full rounded-lg object-cover" src={`/images/memo/${id}.jpg`} alt={String(alt)} width={420} height={315} sizes="(max-width: 760px) 31vw, 350px" />
          ))}
        </div>
      </section>
    </>
  );
}