import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, visibleProjects } from '../content/projects';
import type { Project } from '../content/types';
import { Panel, SectionHead } from '../components/ui';
import { photos } from '../content/site';
import { ProjectCover } from '../components/ProjectCover';
import { cn } from '../lib/utils';

export function StatusMark({ status, className }: { status: Project['status']; className?: string }) {
  const tone = status === 'Completed' ? 'bg-emerald-500' : status === 'Concept' ? 'bg-amber-400' : 'bg-cyan-400';
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap', className)}>
      <span aria-hidden className={cn('h-1.5 w-1.5 rounded-full', tone)} />
      {status}
    </span>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>('All');
  const list = useMemo(
    () => (filter === 'All' ? visibleProjects : visibleProjects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-10 sm:py-16">
      <div className="shell">
        <Panel image={photos.projectsPanel} tint className="min-h-[22rem] sm:min-h-[26rem]">
          <div className="inner grid min-h-[inherit] items-end gap-6 py-10 sm:py-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-[15px] font-semibold text-white/85">Selected work</p>
              <p aria-hidden className="mt-2 text-[3.4rem] leading-none font-bold tracking-[-0.045em] sm:text-[6rem]">
                Projects
              </p>
            </div>
            <div className="max-w-[22rem] md:justify-self-end">
              <p className="text-[1.1rem] leading-snug font-semibold">Real operations, real systems</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                Business systems from my work, and digital products I’m building on my own.
              </p>
            </div>
          </div>
        </Panel>
      </div>

      <div className="shell pt-16 sm:pt-24">
        <div className="inner">
          <SectionHead
            id="projects-title"
            kicker="Selected work"
            title="Systems that solve real operational problems"
            lead="Work projects are described at a high level only, with no company code, data or screenshots."
          />

          <div role="group" aria-label="Filter projects by type" className="mt-10 flex flex-wrap gap-2">
            {projectCategories.map((c) => {
              const count = c === 'All' ? visibleProjects.length : visibleProjects.filter((p) => p.category === c).length;
              const on = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={cn(
                    'inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium transition-colors',
                    on ? 'bg-accent text-white' : 'surface strong hover:bg-card-2 dark:hover:bg-dcard-2',
                  )}
                >
                  {c}
                  <span className={on ? 'text-white/70' : 'faint'}>{count}</span>
                </button>
              );
            })}
          </div>

          <ul aria-live="polite" className="mt-8 grid gap-x-4 gap-y-10 md:grid-cols-2">
            {list.map((p, i) => (
              <li key={p.slug} className={list.length % 2 === 1 && i === 0 ? 'md:col-span-2' : undefined}>
                <Link to={`/projects/${p.slug}`} className="group block">
                  <div
                    className={cn(
                      'aspect-[4/3] overflow-hidden rounded-[22px]',
                      list.length % 2 === 1 && i === 0 ? 'sm:aspect-[16/7]' : 'sm:aspect-[16/11]',
                    )}
                  >
                    <ProjectCover project={p} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-medium faint">
                    <span className="text-accent dark:text-accent-soft">{p.category}</span>
                    <StatusMark status={p.status} />
                  </div>
                  <h3 className="mt-2 text-[22px] leading-tight font-semibold tracking-[-0.015em] strong">{p.title}</h3>
                  <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed">{p.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2.5 rounded-full py-1 text-[14px] font-semibold strong">
                    View project
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={14} aria-hidden />
                    </span>
                    <span className="sr-only">View project details</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
