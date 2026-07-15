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
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const activeProject = items[activeIndex] ?? items[0];

  const selectProject = (index: number) => {
    if (index === activeIndex) return;
    startTransition(() => setActiveIndex(index));
  };
  const toggleProject = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto grid w-full max-w-[1420px] gap-12 lg:grid-cols-[360px_minmax(0,660px)] lg:items-center lg:justify-between lg:gap-16 xl:grid-cols-[400px_minmax(0,660px)] xl:gap-20"
    >
      <div className="min-w-0">
        <p
          id="projects-title"
          className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 lg:mb-8"
        >
          {projects.marker}
        </p>

        <ProjectGroup
          label={projects.productGroup}
          items={items}
          kind="product"
          activeIndex={activeIndex}
          openIndex={openIndex}
          onSelect={selectProject}
          onToggle={toggleProject}
          projects={projects}
        />
        <ProjectGroup
          label={projects.siteGroup}
          items={items}
          kind="site"
          activeIndex={activeIndex}
          openIndex={openIndex}
          onSelect={selectProject}
          onToggle={toggleProject}
          projects={projects}
        />
      </div>

      <div className="hidden lg:block">
        <ProjectDetail project={activeProject} projects={projects} />
      </div>
    </section>
  );
}

function ProjectGroup({
  label,
  items,
  kind,
  activeIndex,
  openIndex,
  onSelect,
  onToggle,
  projects,
}: {
  label: string;
  items: Project[];
  kind: Project["kind"];
  activeIndex: number;
  openIndex: number | null;
  onSelect: (index: number) => void;
  onToggle: (index: number) => void;
  projects: Projects;
}) {
  return (
    <div className="mb-7 last:mb-0">
      <h2 className="mb-2 font-serif text-[13px] italic text-white/45">
        {label}
      </h2>
      <ul>
        {items.map((project, index) => {
          if (project.kind !== kind) return null;

          return (
            <ProjectRow
              key={project.title}
              project={project}
              index={index}
              active={index === activeIndex}
              open={index === openIndex}
              onSelect={onSelect}
              onToggle={onToggle}
              projects={projects}
            />
          );
        })}
      </ul>
    </div>
  );
}

function ProjectRow({
  project,
  index,
  active,
  open,
  onSelect,
  onToggle,
  projects,
}: {
  project: Project;
  index: number;
  active: boolean;
  open: boolean;
  onSelect: (index: number) => void;
  onToggle: (index: number) => void;
  projects: Projects;
}) {
  const href = project.links?.[0]?.href;
  const panelId = `project-panel-${index}`;

  const desktopRowClass =
    "group hidden w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3.5 text-left no-underline lg:grid";
  const titleClass = (isActive: boolean) =>
    `truncate font-display text-[17px] font-medium uppercase tracking-[0.025em] transition-colors md:text-[19px] ${
      isActive ? "text-white" : "text-white/50 group-hover:text-white/85"
    }`;

  const desktopTitle = (
    <>
      <span className="flex min-w-0 items-baseline gap-2.5">
        <span className={titleClass(active)}>{project.title}</span>
        {href && (
          <span
            aria-hidden
            className="shrink-0 font-mono text-[11px] text-white/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            ↗
          </span>
        )}
      </span>
      <span
        className={`font-mono text-[9px] tracking-[0.14em] transition-opacity ${
          active ? "opacity-70" : "opacity-25"
        }`}
      >
        {project.year}
      </span>
    </>
  );

  return (
    <li className="border-b border-white/10">
      {/* Desktop: hover selects, click opens the project itself */}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-controls="project-detail"
          onFocus={() => onSelect(index)}
          onMouseEnter={() => onSelect(index)}
          className={desktopRowClass}
        >
          {desktopTitle}
        </a>
      ) : (
        <button
          type="button"
          aria-controls="project-detail"
          aria-pressed={active}
          onClick={() => onSelect(index)}
          onFocus={() => onSelect(index)}
          onMouseEnter={() => onSelect(index)}
          className={desktopRowClass}
        >
          {desktopTitle}
        </button>
      )}

      {/* Mobile: tap unfolds details right under the title (accordion) */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onToggle(index)}
        className="grid min-h-[52px] w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 py-3.5 text-left lg:hidden"
      >
        <span className={titleClass(open)}>{project.title}</span>
        <span
          className={`font-mono text-[9px] tracking-[0.14em] transition-opacity ${
            open ? "opacity-70" : "opacity-25"
          }`}
        >
          {project.year}
        </span>
        <span
          aria-hidden
          className={`w-4 text-center font-mono text-[15px] leading-none text-white/55 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pb-6 pt-1">
            <p className="font-serif text-[14px] italic leading-relaxed text-white/70">
              {project.role}
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-white/82">
              {project.description}
            </p>

            {project.details && project.details.length > 0 && (
              <div className="mt-5 border-t border-white/15 pt-4">
                <h3 className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">
                  {projects.contributionLabel}
                </h3>
                <ul className="grid gap-y-2">
                  {project.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2.5 text-[13px] leading-[1.5] text-white/68"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.75em] h-px w-2.5 shrink-0 bg-white/40"
                      />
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
                className="mt-5 inline-flex min-h-11 w-full items-center justify-between gap-3 border border-white/25 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 no-underline transition-colors active:bg-white/10"
              >
                {projects.visitLabel}
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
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
