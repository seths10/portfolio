import { ArrowUpRight } from "lucide-react";
import { platform } from "@/lib/data";
import "./studies.css";

export function Platform({ compact = false }: { compact?: boolean }) {
  return (
    <section className="platform" aria-labelledby="platform-title">
      <div>
        <div className="kicker">What I’m building</div>
        <h2 id="platform-title" className="mb-3">MySapienta</h2>
        <p className="lead">{platform.lead}</p>
      </div>
      <dl className="figures">
        {platform.figures.map(([n, label]) => (
          <div key={label}><dt className="sr-only">{label}</dt><dd><strong>{n}</strong>{label}</dd></div>
        ))}
      </dl>
      {!compact && (
        <div className="groups">
          {platform.groups.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      )}
      <p className="role"><strong>My role: </strong>{platform.role}</p>
      <a className="more" href={platform.href}>Visit MySapienta <ArrowUpRight /></a>
    </section>
  );
}
