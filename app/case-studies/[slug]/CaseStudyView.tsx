import Motion from "../../Motion";
import { allSkills, matched } from "../../data/skills";
import { Project } from "../../data/projects";
export default function Study({
  project: p,
  next,
}: {
  project: Project;
  prev: Project | null;
  next: Project | null;
}) {
  const back = p.kind === "achievement" ? "Beyond code" : "Work";
  return (
    <main className="study">
      <Motion />
      <div className="caseBackdrop" aria-hidden="true" />
      <header>
        <a href="/" aria-label="Home">
          <img width="76" src="/mark.svg" alt="" />
        </a>
        <a href="/#skills">Skills skyline</a>
        <a href={back === "Work" ? "/#archive" : "/#beyond"}>
          All {back.toLowerCase()}
        </a>
      </header>
      <div className="kicker">
        {p.company.split(" Technologies")[0]} · {p.year}
      </div>
      <h1>
        {p.title.split(" — ")[0]}
        <span>.</span>
      </h1>
      <h3>{p.subtitle}</h3>
      <p>{p.role}</p>
      <div className="tech">
        <h3>
          {p.kind === "achievement"
            ? "Skills behind the achievement"
            : "Skills in this project"}
        </h3>
        <div className="skillButtons">
          {matched(p.slug).map((s) => (
            <a key={s.name} href={"/#skill-" + allSkills.indexOf(s)}>
              {s.name}
            </a>
          ))}
          {p.technologies
            .filter(
              (t) =>
                !matched(p.slug).some(
                  (s) =>
                    s.name === t ||
                    s.name.startsWith(t + " ") ||
                    s.name.startsWith(t + ".") ||
                    (
                      {
                        "Figma MCP": "MCP Integration",
                        "AEM EDS": "AEM Edge Delivery Services",
                        "AI Agents": "AI Agent Orchestration",
                      } as Record<string, string>
                    )[t] === s.name,
                ),
            )
            .map((t) => (
              <span key={t}>{t}</span>
            ))}
        </div>
      </div>
      {p.heroImage && (
        <img
          className="cover"
          src={p.heroImage.src}
          alt={p.heroImage.alt || p.title}
        />
      )}
      {p.overview.map((x) => (
        <p key={x}>{x}</p>
      ))}
      <div className="metrics">
        {p.impact.map((x) => (
          <div key={x.label}>
            <h3>{x.value}</h3>
            {x.label}
            <p>{x.note}</p>
          </div>
        ))}
      </div>
      {p.gallery && (
        <div className="gallery">
          {p.gallery
            .filter((x) => x.src && x.src !== p.heroImage?.src)
            .map((x) => (
              <figure key={x.src}>
                <a href={x.src}>
                  <img src={x.src} loading="lazy" alt={x.caption} />
                </a>
                <figcaption>{x.caption}</figcaption>
              </figure>
            ))}
        </div>
      )}
      {[
        [p.challengesLabel || "The challenge", p.challenges],
        [p.approachLabel || "Approach", p.approach],
        [p.contributionsLabel || "My contributions", p.contributions],
        [p.stackLabel || "Tools & skills", p.stack],
        [p.timelineLabel || "Timeline", p.timeline],
      ].map(([title, list], i) => (
        <details key={i} open={i === 1}>
          <summary>
            {String(title)}
            <span>+</span>
          </summary>
          {typeof list !== "string" &&
            list.map((x, j) => (
              <p key={j}>
                {typeof x === "string" ? (
                  x
                ) : "group" in x ? (
                  <>
                    <strong>{x.group}</strong>
                    <br />
                    {x.items.join(" · ")}
                  </>
                ) : (
                  <>
                    <strong>{"phase" in x ? x.phase : x.title}</strong>
                    <br />
                    {x.desc}
                  </>
                )}
              </p>
            ))}
        </details>
      ))}
      {next && (
        <footer>
          <a href={"/case-studies/" + next.slug + "/"}>
            Next / {next.title.split(" — ")[0]}
          </a>
        </footer>
      )}
    </main>
  );
}
