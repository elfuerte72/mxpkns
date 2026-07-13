"use client";

import { startTransition, useState } from "react";
import type { Dict } from "@/content/i18n";

type Projects = Dict["projects"];
type Project = Projects["items"][number];

export function ProjectShowcase({ projects }: { projects: Projects }) {
  const { items } = projects;
  const featuredIndex = items.findIndex(
    (item) => item.title === "Oplatishka",
  );
  const [activeIndex, setActiveIndex] = useState(
    featuredIndex >= 0 ? featuredIndex : 0,
  );
  const activeProject = items[activeIndex] ?? items[0];
  const selectProject = (index: number) => {
    if (index === activeIndex) return;
    startTransition(() => setActiveIndex(index));
  };

  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto grid w-full max-w-[1420px] gap-12 lg:grid-cols-[360px_minmax(0,660px)] lg:items-center lg:justify-between lg:gap-16 xl:grid-cols-[400px_minmax(0,660px)] xl:gap-20"
    >
      <div className="min-w-0">
        <p
          id="projects-title"
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45"
        >
          {projects.marker}
        </p>

        <ProjectGroup
          label={projects.productGroup}
          items={items}
          kind="product"
          activeIndex={activeIndex}
          onSelect={selectProject}
        />
        <ProjectGroup
          label={projects.siteGroup}
          items={items}
          kind="site"
          activeIndex={activeIndex}
          onSelect={selectProject}
        />
      </div>

      <ProjectDetail project={activeProject} projects={projects} />
    </section>
  );
}

function ProjectGroup({
  label,
  items,
  kind,
  activeIndex,
  onSelect,
}: {
  label: string;
  items: Project[];
  kind: Project["kind"];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="mb-7 last:mb-0">
      <h2 className="mb-2 font-serif text-[13px] italic text-white/45">
        {label}
      </h2>
      <ul>
        {items.map((project, index) => {
          if (project.kind !== kind) return null;
          const active = index === activeIndex;

          return (
            <li key={project.title} className="border-b border-white/10">
              <button
                type="button"
                aria-controls="project-detail"
                aria-pressed={active}
                onClick={() => onSelect(index)}
                onFocus={() => onSelect(index)}
                onMouseEnter={() => onSelect(index)}
                className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3.5 text-left"
              >
                <span
                  className={`truncate font-display text-[17px] font-medium uppercase tracking-[0.025em] transition-colors md:text-[19px] ${
                    active
                      ? "text-white"
                      : "text-white/50 group-hover:text-white/85"
                  }`}
                >
                  {project.title}
                </span>
                <span
                  className={`font-mono text-[9px] tracking-[0.14em] transition-opacity ${
                    active ? "opacity-70" : "opacity-25"
                  }`}
                >
                  {project.year}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ProjectDetail({
  project,
  projects,
}: {
  project: Project;
  projects: Projects;
}) {
  const href = project.links?.[0]?.href;

  return (
    <article
      id="project-detail"
      aria-live="polite"
      className="w-full max-w-[660px]"
    >
      <div className="min-w-0 drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
        <div className="mb-5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
          <span>{project.kind === "product" ? projects.productGroup : projects.siteGroup}</span>
        </div>

        <h2 className="font-display text-[42px] font-medium uppercase leading-[0.9] tracking-[0.01em] text-white sm:text-[50px] xl:text-[56px]">
          {project.title}
        </h2>
        <p className="mt-3 max-w-[42ch] font-serif text-[15px] italic leading-relaxed text-white/70">
          {project.role}
        </p>
        <p className="mt-5 max-w-[54ch] text-[14px] leading-[1.6] text-white/82">
          {project.description}
        </p>

        {project.details && project.details.length > 0 && (
          <div className="mt-6 border-t border-white/15 pt-5">
            <h3 className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">
              {projects.contributionLabel}
            </h3>
            <ul className="grid gap-x-7 gap-y-2 md:grid-cols-2">
              {project.details.map((detail) => (
                <li
                  key={detail}
                  className="flex max-w-[58ch] gap-2.5 text-[12px] leading-[1.5] text-white/68"
                >
                  <span aria-hidden className="mt-[0.75em] h-px w-2.5 shrink-0 bg-white/40" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex w-fit items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/78 no-underline transition-colors hover:text-white"
          >
            {projects.visitLabel}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
