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
      <p className="text-sm text-zinc-500">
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
      className="group flex w-[260px] shrink-0 flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all hover:border-zinc-300 hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)] sm:w-auto"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-zinc-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          {CATEGORY_LABEL[project.category]} · {project.year}
        </span>
        {project.url ? (
          <ArrowUpRight className="size-4 text-zinc-400 transition-colors group-hover:text-black" />
        ) : null}
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base font-medium leading-snug tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600">
          {project.summary}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {project.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="rounded-md bg-zinc-50 px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-500"
          >
            {s}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}
