import type { CSSProperties } from "react";
import Image from "next/image";
import CrewDiagram from "@/components/CrewDiagram";
import Disclosure from "@/components/Disclosure";
import { earlierProjects, projects, type Project } from "@/lib/projects";

const tints = ["mon", "wed", "sat"];
const earlierTints = ["sun", "fri", "thu"];

function ProjectBand({ project, tint }: { project: Project; tint: string }) {
  return (
    <article
      id={project.id}
      className="band plastic"
      style={{ "--t": `var(--p-${tint})` } as CSSProperties}
    >
      <div className="band__text">
        <h3 className="band__name">{project.name}</h3>
        <p className="band__tagline">{project.tagline}</p>
        <p>{project.summary}</p>
        <Disclosure label="How it works" items={project.points} />
        <p className="band__stack">{project.stack.join(", ")}</p>
        {project.links.length > 0 ? (
          <div className="actions">
            {project.links.map((link) => (
              <a
                key={link.href}
                className="btn"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
      <div className="band__visual">
        {project.image ? (
          <Image
            className="shot"
            src={project.image.src}
            alt={project.image.alt}
            width={1280}
            height={720}
            sizes="(max-width: 60rem) 100vw, 720px"
          />
        ) : (
          <CrewDiagram />
        )}
        <p className="stamp band__stamp">Built {project.date}</p>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2>Three builds, opened up</h2>
        <div className="bands">
          {projects.map((project, index) => (
            <ProjectBand key={project.name} project={project} tint={tints[index]} />
          ))}
        </div>
        <div className="earlier">
          <h3 className="earlier__head">Earlier projects</h3>
          <ul className="earlier__list">
            {earlierProjects.map((project, index) => (
              <li
                key={project.name}
                className="mini plastic"
                style={{ "--t": `var(--p-${earlierTints[index]})` } as CSSProperties}
              >
                <Image
                  className="shot mini__shot"
                  src={project.image.src}
                  alt={project.image.alt}
                  width={960}
                  height={540}
                  sizes="(max-width: 40rem) 100vw, 480px"
                />
                <div className="mini__text">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                  <div className="mini__actions">
                    <a
                      className="btn btn--small"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name}`}
                    >
                      Open project
                    </a>
                    <a
                      className="btn btn--small"
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View code for ${project.name}`}
                    >
                      View code
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
