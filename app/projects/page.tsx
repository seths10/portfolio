import { ArrowUpRight } from "lucide-react";
import { Platform } from "@/components/platform";
import { Studies } from "@/components/studies";
import { pageMetadata } from "@/config/site";
import { projects } from "@/lib/data";

export const metadata = pageMetadata("/projects", "Projects", "MySapienta, a school management platform for Ghana, plus AI research tools and a campus bus tracker with my team. Explore smaller projects, live demos and source code.");

export default function ProjectsPage() {
  return (
    <>
      <header className="intro">
        <div className="kicker">01 / Projects</div>
        <h1>Build notes<span className="ink">.</span></h1>
        <p>From a school platform on any phone to a bus moving across a map, here’s how the pieces fit together.</p>
      </header>
      <Platform />
      <Studies full />
      <section className="block-section">
        <h2 className="mb-4">Side projects</h2>
        {projects.map(project => (
          <article key={project.id} className="list-row">
            <h3>{project.title}</h3>
            <div>
              <p>{project.description}</p>
              <div className="links">
                <a href={project.liveUrl}>Demo <span className="sr-only">of {project.title}</span><ArrowUpRight /></a>
                <a href={project.githubUrl}>Code <span className="sr-only">for {project.title}</span><ArrowUpRight /></a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}