import { profile } from "../content/profile";
import { techStack } from "../content/skills";
import { photos } from "../content/site";
import { PanelNav } from "../components/Navbar";
import { Panel, PillButton } from "../components/ui";
import { ResumeButton } from "../components/ResumeButton";

const specialties = [
  "Warehouse operations",
  "IT systems development",
  "Process automation",
  "AI-assisted development",
];

export function Hero() {
  const tools = techStack
    .flatMap((g) => g.items)
    .filter((t) => !/Applications|Hosting|Integrations/.test(t));
  return (
    <section id="home" aria-label="Introduction">
      <div className="shell pt-3 sm:pt-5">
        <Panel
          image={photos.hero}
          tint
          className="min-h-[calc(100svh-1.5rem)] sm:min-h-[42rem]"
        >
          <div className="inner flex min-h-[inherit] flex-col">
            <PanelNav />
            <div className="grid flex-1 items-end gap-10 pt-10 pb-10 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
              <div className="rise">
                <p className="text-[18px] font-semibold">
                  {profile.hero.greeting},
                </p>
                <h1 className="mt-2 text-[3.4rem] leading-[0.95] font-bold tracking-[-0.045em] sm:text-[5.2rem] lg:text-[6.2rem]">
                  IT Systems
                  <br />
                  Specialist
                </h1>
              </div>
              <div className="rise max-w-[24rem] lg:justify-self-end">
                <p className="text-[1.25rem] leading-snug font-semibold">
                  {profile.hero.headline}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                  {profile.hero.description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <PillButton section="projects" tone="light">
                    View my projects
                  </PillButton>
                  <ResumeButton variant="ghost-light" />
                </div>
              </div>
            </div>
            <ol className="grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-4">
              {specialties.map((s, i) => (
                <li key={s} className="text-[14px] font-medium">
                  <span className="block text-[12.5px] font-semibold text-white/70">
                    #0{i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </Panel>
      </div>

      <div className="shell">
        <div className="inner flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:gap-10">
          <p className="max-w-[7rem] shrink-0 text-[13px] leading-tight font-semibold strong">
            Tools I build with
          </p>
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
