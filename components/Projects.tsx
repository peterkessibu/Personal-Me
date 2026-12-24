import Image from "next/image";
import CrewDiagram from "@/components/CrewDiagram";
import { earlierProjects, projects, type Project } from "@/lib/projects";

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
      {project.image ? (
        <div className="relative aspect-video self-start overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 550px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <CrewDiagram />
      )}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-display text-3xl font-bold tracking-tight">
            {project.name}
          </h3>
          <p className="text-muted">{project.date}</p>
        </div>
        <p className="mt-1 text-lg font-medium text-primary">{project.tagline}</p>
        <p className="mt-4 leading-relaxed">{project.summary}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-primary">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm font-medium">{project.stack.join(", ")}</p>
        {project.links.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-x-6">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
          Work
        </h2>
        <div className="mt-10 space-y-16 md:space-y-24">
          {projects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
        <h3 className="mt-20 font-display text-2xl font-bold tracking-tight">
          Earlier projects
        </h3>
        <ul className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:gap-x-14">
          {earlierProjects.map((project) => (
            <li key={project.name}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-foreground"
              >
                {project.name}
              </a>
              {project.description ? (
                <p className="leading-relaxed text-muted">{project.description}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
