import { ArrowRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProject, visibleProjects } from '../content/projects';
import { StatusMark } from '../sections/Projects';
import { PanelNav } from '../components/Navbar';
import { ProjectCover } from '../components/ProjectCover';
import { PillButton } from '../components/ui';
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
    <article>
      <div className="shell pt-3 sm:pt-5">
        <div className="panel min-h-[34rem] sm:min-h-[38rem]">
          <div className="absolute inset-0 -z-10">
            <ProjectCover project={project} large />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
          <div className="inner flex min-h-[inherit] flex-col">
            <PanelNav />
            <div className="mt-auto grid gap-6 pb-10 sm:pb-12 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <p className="flex flex-wrap gap-x-4 text-[14px] font-semibold text-accent-soft">
                  <span>{project.category} project</span>
                  <StatusMark status={project.status} className="font-medium text-white/80" />
                </p>
                <h1 className="mt-3 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[4rem]">
                  {project.title}
                </h1>
              </div>
              <p className="max-w-[24rem] text-[15px] leading-relaxed text-white/80 md:justify-self-end">{project.summary}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="shell py-16 sm:py-24">
        <div className="inner grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <div>
            <p className="kicker">Overview</p>
            <p className="lead mt-3">{project.description}</p>

            <h2 className="h3 mt-12">What it does</h2>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[15px]">
                  <Check size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-3">
            <div className="surface rounded-[20px] p-6">
              <h2 className="h3 text-[16px]">Built with</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {project.context && (
              <div className="surface rounded-[20px] p-6 text-[14.5px] leading-relaxed">
                <h2 className="h3 text-[16px]">About this project</h2>
                <p className="mt-2">{project.context}</p>
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {project.links.map((l) => (
                  <PillButton key={l.href} href={l.href} external tone="dark">
                    {l.label}
                  </PillButton>
                ))}
              </div>
            )}
          </aside>
        </div>

        {project.images.length > 1 && (
          <div className="inner mt-16">
            <h2 className="h3">Screens</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.images.slice(1).map((src, i) => (
                <img
                  key={src}
                  src={asset(src)}
                  alt={`${project.title}, screen ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={900}
                  className="aspect-video w-full rounded-[20px] bg-dcard object-cover"
                />
              ))}
            </div>
          </div>
        )}

        {next && next.slug !== project.slug && (
          <div className="inner mt-16">
            <Link to={`/projects/${next.slug}`} className="group surface flex items-center justify-between gap-4 rounded-[22px] p-6 sm:p-8">
              <span>
                <span className="block text-[13px] font-semibold text-accent dark:text-accent-soft">Next project</span>
                <span className="mt-1 block text-[22px] font-semibold tracking-tight strong">{next.title}</span>
              </span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-1">
                <ArrowRight size={18} aria-hidden />
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
