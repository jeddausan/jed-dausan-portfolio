import { Link, useParams } from 'react-router-dom';
import { getProject, visibleProjects } from '../content/projects';
import { StatusMark } from '../sections/Projects';
import { usePageMeta } from '../lib/seo';
import { asset } from '../lib/utils';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageMeta({
    title: project?.title,
    description: project?.description,
    path: project ? `/projects/${project.slug}/` : '/',
  });
  if (!project) return <NotFound />;

  const idx = visibleProjects.findIndex((p) => p.slug === project.slug);
  const next = visibleProjects[(idx + 1) % visibleProjects.length];

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <div className="wrap">
        <Link to="/#projects" className="link text-[15px]">
          Back to all projects
        </Link>

        <header className="mt-10 max-w-[48rem]">
          <h1 className="display text-[2.9rem] sm:text-[4.4rem]">{project.title}</h1>
          <p className="muted mt-6 max-w-[40rem] text-[1.15rem] leading-relaxed">{project.description}</p>
        </header>

        <dl className="mt-10 grid grid-cols-2 border-y-2 border-ink text-[15px] sm:grid-cols-4 dark:border-night-ink">
          <div className="rule border-r py-4 pr-4">
            <dt className="text-ink-faint dark:text-night-soft">Type</dt>
            <dd className="mt-1 font-semibold">{project.category}</dd>
          </div>
          <div className="rule py-4 pl-4 sm:border-r sm:pr-4">
            <dt className="text-ink-faint dark:text-night-soft">Status</dt>
            <dd className="mt-1 font-semibold">
              <StatusMark status={project.status} />
            </dd>
          </div>
          <div className="rule col-span-2 border-t py-4 sm:border-t-0 sm:pl-4">
            <dt className="text-ink-faint dark:text-night-soft">Built with</dt>
            <dd className="mt-1 font-semibold">{project.technologies.join(', ')}</dd>
          </div>
        </dl>

        {project.images.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {project.images.map((src, i) => (
              <img
                key={src}
                src={asset(src)}
                alt={`${project.title}, screenshot ${i + 1}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={i === 0 ? 'w-full rounded-[4px] sm:col-span-2' : 'w-full rounded-[4px]'}
              />
            ))}
          </div>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <section aria-labelledby="features-title">
            <h2 id="features-title" className="h3">
              What it does
            </h2>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="rule border-b py-3 text-[16px]">
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <aside className="space-y-6">
            {project.context && (
              <div className="border-l-2 border-signal pl-4 text-[15px] leading-relaxed dark:border-night-signal">
                <p className="font-semibold">About this project</p>
                <p className="muted mt-1">{project.context}</p>
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <ul className="space-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                      {l.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <Link to={`/projects/${next.slug}`} className="group rule mt-20 block border-t-2 border-ink pt-5 dark:border-night-ink">
            <span className="muted text-[15px]">Next project</span>
            <span className="display mt-2 block text-[2rem] group-hover:text-signal sm:text-[2.6rem] dark:group-hover:text-night-signal">
              {next.title}
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}
