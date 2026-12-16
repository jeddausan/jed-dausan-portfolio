import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { projectCategories, visibleProjects } from "../content/projects";
import type { Project } from "../content/types";
import { SectionBanner } from "../components/ui";
import { photos } from "../content/site";
import { ProjectCover } from "../components/ProjectCover";
import { cn } from "../lib/utils";

export function StatusMark({
  status,
  className,
}: {
  status: Project["status"];
  className?: string;
}) {
  const tone =
    status === "Completed"
      ? "bg-emerald-500"
      : status === "Concept"
        ? "bg-amber-400"
        : "bg-cyan-400";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", tone)} />
      {status}
    </span>
  );
}

function ViewLink() {
  return (
    <span className="mt-auto inline-flex items-center gap-2.5 pt-5 text-[14px] font-semibold strong">
      View project
      <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-0.5">
        <ArrowRight size={14} aria-hidden />
      </span>
      <span className="sr-only">View project details</span>
    </span>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-medium faint">
      <span className="text-accent dark:text-accent-soft">{p.category}</span>
      <StatusMark status={p.status} />
    </div>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group surface grid overflow-hidden rounded-[24px] lg:grid-cols-[1.35fr_1fr]"
    >
      <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[24rem]">
        <ProjectCover
          project={p}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-9">
        <Meta p={p} />
        <h3 className="mt-3 text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.025em] strong sm:text-[2rem]">
          {p.title}
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed">{p.summary}</p>
        {p.technologies.length > 0 && (
          <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-1.5">
            {p.technologies.slice(0, 4).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
        <ViewLink />
      </div>
    </Link>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group surface flex h-full flex-col overflow-hidden rounded-[22px]"
    >
      <div className="aspect-[16/11] overflow-hidden">
        <ProjectCover
          project={p}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Meta p={p} />
        <h3 className="mt-2 text-[20px] leading-tight font-semibold tracking-[-0.015em] strong">
          {p.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed">{p.summary}</p>
        <ViewLink />
      </div>
    </Link>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const list = useMemo(
    () =>
      filter === "All"
        ? visibleProjects
        : visibleProjects.filter((p) => p.category === filter),
    [filter],
  );
  const [first, ...rest] = list;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="py-8 sm:py-12"
    >
      <div className="shell">
        <SectionBanner
          image={photos.projectsPanel}
          kicker="Selected work"
          word="Projects"
          titleId="projects-title"
          title="Systems that solve real operational problems"
          lead="Business systems from my work, and digital products I’m building on my own."
        />
      </div>

      <div className="shell pt-10 sm:pt-14">
        <div className="inner">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter projects by type"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((c) => {
                const count =
                  c === "All"
                    ? visibleProjects.length
                    : visibleProjects.filter((p) => p.category === c).length;
                const on = filter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium transition-colors",
                      on
                        ? "bg-accent text-white"
                        : "surface strong hover:bg-card-2 dark:hover:bg-dcard-2",
                    )}
                  >
                    {c}
                    <span className={on ? "text-white/70" : "faint"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="max-w-[24rem] text-[13.5px] leading-snug faint sm:text-right">
              Work projects are described at a high level only, with no company
              code, data or screenshots.
            </p>
          </div>

          <div aria-live="polite" className="mt-8 space-y-4">
            {first && <FeaturedCard p={first} />}
            {rest.length > 0 && (
              <ul
                className={cn(
                  "grid gap-4 md:grid-cols-2",
                  rest.length >= 3 && "lg:grid-cols-3",
                )}
              >
                {rest.map((p) => (
                  <li key={p.slug}>
                    <Card p={p} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
