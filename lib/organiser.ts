import { earlierProjects, projects } from "@/lib/projects";

export type Compartment = {
  name: string;
  line?: string;
  stamp?: string;
  link: { label: string; href: string };
};

/** Seven compartments, one per project: the three case studies, then the earlier ones. */
export const compartments: Compartment[] = [
  ...projects.map((project) => ({
    name: project.name,
    line: project.tagline,
    stamp: project.date,
    link: { label: `Look inside ${project.name}`, href: `#${project.id}` },
  })),
  ...earlierProjects.map((project) => ({
    name: project.name,
    line: project.short,
    link: { label: `Open ${project.short ? "project" : project.name}`, href: project.href },
  })),
];
