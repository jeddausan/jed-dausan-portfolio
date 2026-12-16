import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, visibleProjects } from '../content/projects';
import type { Project } from '../content/types';
import { Section } from '../components/Section';
import { cn } from '../lib/utils';

export function StatusMark({ status }: { status: Project['status'] }) {
  const tone =
    status === 'Completed'
      ? 'bg-ink dark:bg-night-ink'
      : status === 'In development' || status === 'In production'
        ? 'bg-flow'
        : 'border border-ink-faint bg-transparent';
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden className={cn('h-2 w-2 rounded-full', tone)} />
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
    <Section
      id="projects"
      title="Projects"
      intro="Manufacturing and warehouse systems from my work, and digital products of my own. Work projects are described at a high level only: no company code, data or screenshots."
    >
      <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-x-6 gap-y-2">
        {projectCategories.map((c) => {
          const count = c === 'All' ? visibleProjects.length : visibleProjects.filter((p) => p.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={cn(
                'min-h-10 border-b-2 text-[15px] font-semibold transition-colors',
                active
                  ? 'border-signal text-ink dark:border-night-signal dark:text-night-ink'
                  : 'border-transparent text-ink-soft hover:text-ink dark:text-night-soft dark:hover:text-night-ink',
              )}
            >
              {c === 'All' ? 'All projects' : c} <span className="font-normal text-ink-faint">({count})</span>
            </button>
          );
        })}
      </div>

      {/* column heads, desktop only */}
      <div
        aria-hidden
        className="rule mt-8 hidden grid-cols-[minmax(0,1fr)_8.5rem_9rem] gap-6 border-b-2 border-ink pb-2 text-[13px] font-semibold text-ink-soft md:grid dark:border-night-ink dark:text-night-soft"
      >
        <span>Project</span>
        <span>Type</span>
        <span>Status</span>
      </div>

      <ul aria-live="polite" className="mt-6 md:mt-0">
        {list.map((p) => (
          <li key={p.slug} className="rule border-b first:border-t md:first:border-t-0">
            <Link
              to={`/projects/${p.slug}`}
              className="group grid gap-x-6 gap-y-2 py-6 transition-colors hover:bg-stock md:grid-cols-[minmax(0,1fr)_8.5rem_9rem] md:px-3 md:-mx-3 dark:hover:bg-night-raised"
            >
              <div className="min-w-0">
                <h3 className="h3 group-hover:text-signal dark:group-hover:text-night-signal">{p.title}</h3>
                <p className="muted mt-1.5 max-w-[36rem] text-[15.5px] leading-relaxed">{p.summary}</p>
                <p className="mt-3 text-[14px] text-ink-faint dark:text-night-soft">Built with {p.technologies.join(', ')}</p>
              </div>
              <div className="flex gap-4 text-[14.5px] md:contents">
                <span className="md:pt-1">{p.category}</span>
                <span className="md:pt-1">
                  <StatusMark status={p.status} />
                </span>
              </div>
              <span className="sr-only">View project details</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
