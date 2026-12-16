import { profile } from "../content/profile";
import { journey } from "../content/experience";
import { photos } from "../content/site";
import { SectionBanner } from "../components/ui";
import { ResumeButton } from "../components/ResumeButton";
import { asset } from "../lib/utils";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-8 sm:py-12">
      <div className="shell">
        <SectionBanner
          image={photos.aboutPanel}
          kicker="Operations & IT"
          word="About"
          titleId="about-title"
          title="Operations know-how. Developer mindset."
          lead="Grounded in operations, driven by practical software."
        />
      </div>

      <div className="shell pt-12 sm:pt-16">
        <div className="inner">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="lead max-w-[32rem]">
                I understand how the work really gets done on the floor, and I
                build the software that makes it easier.
              </p>
              <div className="mt-6 max-w-[36rem] space-y-4 text-[15.5px] leading-[1.75]">
                {profile.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <ul
                aria-label="Areas of experience"
                className="mt-8 flex max-w-[36rem] flex-wrap gap-2"
              >
                {profile.focusAreas.map((a) => (
                  <li key={a} className="tag text-[13.5px]">
                    {a}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ResumeButton />
              </div>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] lg:sticky lg:top-24 lg:self-start">
              {profile.photo ? (
                <img
                  src={asset(profile.photo)}
                  alt={profile.fullName}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={photos.aboutSide}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                  />
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <p className="text-[4.5rem] leading-none font-bold tracking-[-0.05em] sm:text-[5.5rem]">
                      JD
                    </p>
                    <p className="mt-2 text-[15px] font-semibold">
                      {profile.fullName}
                    </p>
                    <p className="text-[13.5px] text-white/80">
                      {profile.title}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="mt-16 sm:mt-20">
            <h3 className="h3">My path so far</h3>
            <ol className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {journey.map((m, i) => (
                <li
                  key={m.title}
                  className="surface relative rounded-[20px] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[13px] font-semibold text-white">
                      {i + 1}
                    </span>
                    {m.placeholder ? (
                      <span className="todo">Year to be added</span>
                    ) : (
                      <span className="tag">{m.period}</span>
                    )}
                  </div>
                  <p className="h3 mt-6">{m.title}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed">
                    {m.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
