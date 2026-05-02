"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";

const CATEGORY_LABEL: Record<Project["category"], string> = {
  ai: "AI",
  web: "Веб",
  mobile: "Mobile",
  tool: "Tool",
};

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  if (!projects?.length) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Пока нет проектов под этот фильтр. Попробуй спросить иначе.
      </p>
    );
  }

  return (
    <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.url ? "a" : "div";
  return (
    <Wrapper
      {...(project.url
        ? { href: project.url, target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex w-[260px] shrink-0 flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 sm:w-auto"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          {CATEGORY_LABEL[project.category]} · {project.year}
        </span>
        {project.url ? (
          <ArrowUpRight className="size-4 text-zinc-400 transition-colors group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
        ) : null}
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base font-semibold leading-snug tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {project.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="rounded-md bg-zinc-50 px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-500 dark:bg-zinc-800/60 dark:text-zinc-400"
          >
            {s}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}
