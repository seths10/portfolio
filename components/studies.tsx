import { studies } from "@/lib/data";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Illustration } from "./illustrations";
import "./studies.css";

export function Studies({ full = false }: { full?: boolean }) {
  const Heading = full ? "h2" : "h3";
  return (
    <div className="studies">
      {studies.map(({ id, title, context, summary, detail, href, action }, i) => (
        <article key={id} id={id} className="study">
          <Illustration id={id} />
          <div className="kicker">0{i + 1} / {context}</div>
          <Heading>{title}</Heading>
          <p>{summary}</p>
          {full ? (
            <>
              <p>{detail}</p>
              {href && <a className="more" href={href}>{action} <ArrowUpRight /></a>}
            </>
          ) : (
            <Link className="more" href={`/projects#${id}`}>Read notes <span className="sr-only">on {title}</span><ArrowRight /></Link>
          )}
        </article>
      ))}
    </div>
  );
}
