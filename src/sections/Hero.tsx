import { profile } from '../content/profile';
import { techStack } from '../content/skills';
import { PanelNav } from '../components/Navbar';
import { Panel, PillButton } from '../components/ui';
import { ResumeButton } from '../components/ResumeButton';

const specialties = ['Warehouse & inventory', 'ERP & manufacturing systems', 'Process automation', 'AI-assisted development'];

export function Hero() {
  const tools = techStack.flatMap((g) => g.items).filter((t) => !/Applications|Hosting|Integrations/.test(t));
  return (
    <section id="home" aria-label="Introduction">
      <div className="shell pt-3 sm:pt-5">
        <Panel image="images/art/hero.webp" className="min-h-[calc(100svh-1.5rem)] sm:min-h-[44rem]">
          <div className="inner flex min-h-[inherit] flex-col">
            <PanelNav />
            <div className="grid flex-1 items-end gap-10 pt-10 pb-10 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-16 lg:pb-6">
              <div className="rise">
                <p className="text-[17px] font-medium text-white/85">{profile.hero.greeting}</p>
                <h1 className="mt-4 text-[2.7rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[4rem] lg:text-[4.1rem]">
                  {profile.hero.headline}
                </h1>
              </div>
              <div className="rise max-w-[26rem] lg:justify-self-end">
                <p className="text-[1.15rem] leading-snug font-semibold">{profile.tagline}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">{profile.hero.description}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <PillButton section="projects">View my projects</PillButton>
                  <ResumeButton variant="ghost-light" />
                </div>
                {profile.availability.show && (
                  <p className="mt-6 inline-flex items-center gap-2 text-[13.5px] text-white/75">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-400" />
                    {profile.availability.label}
                  </p>
                )}
              </div>
            </div>
            <ol className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 py-7 sm:grid-cols-4">
              {specialties.map((s, i) => (
                <li key={s} className="text-[14px] text-white/85">
                  <span className="block text-[12.5px] font-semibold text-accent-soft">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </Panel>
      </div>

      <div className="shell">
        <div className="inner flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:gap-10">
          <p className="shrink-0 text-[13px] leading-tight font-medium strong">Tools I build with</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] font-semibold faint">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
