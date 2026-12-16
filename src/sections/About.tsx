import { profile } from '../content/profile';
import { journey } from '../content/experience';
import { photos } from '../content/site';
import { Panel } from '../components/ui';
import { ResumeButton } from '../components/ResumeButton';
import { asset } from '../lib/utils';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-10 sm:py-16">
      <div className="shell">
        <Panel image={photos.aboutPanel} tint className="min-h-[22rem] sm:min-h-[26rem]">
          <div className="inner grid min-h-[inherit] items-end gap-6 py-10 sm:py-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-[15px] font-semibold text-white/85">Operations & IT</p>
              <p aria-hidden className="mt-2 text-[3.4rem] leading-none font-bold tracking-[-0.045em] sm:text-[6rem]">
                About
              </p>
            </div>
            <div className="max-w-[20rem] md:justify-self-end">
              <p className="text-[1.15rem] leading-snug font-semibold">The person behind the systems</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/80">Grounded in operations, driven by practical software.</p>
            </div>
          </div>
        </Panel>
      </div>

      <div className="shell pt-16 sm:pt-24">
        <div className="inner">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div>
              <p className="kicker">Who I am</p>
              <h2 id="about-title" className="heading mt-3">
                Operations know-how. Developer mindset.
              </h2>
              <p className="lead mt-6 max-w-[30rem]">
                I understand how the work really gets done on the floor, and I build the software that makes it easier.
              </p>
              <div className="mt-6 max-w-[34rem] space-y-4 text-[15.5px] leading-[1.75]">
                {profile.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-7">
                <ResumeButton />
              </div>
            </div>
            <div className="relative min-h-[22rem] overflow-hidden rounded-[22px] lg:min-h-0">
              {profile.photo ? (
                <img src={asset(profile.photo)} alt={profile.fullName} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  <img
                    src={photos.aboutSide}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <p className="text-[4.5rem] leading-none font-bold tracking-[-0.05em] sm:text-[6rem]">JD</p>
                    <p className="mt-2 text-[15px] font-semibold">{profile.fullName}</p>
                    <p className="text-[13.5px] text-white/80">{profile.title}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <ul aria-label="Areas of experience" className="mt-14 flex flex-wrap gap-2">
            {profile.focusAreas.map((a) => (
              <li key={a} className="tag text-[13.5px]">
                {a}
              </li>
            ))}
          </ul>

          <h3 className="h3 mt-16">My path so far</h3>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((m, i) => (
              <li key={m.title} className="surface rounded-[20px] p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-accent">#0{i + 1}</span>
                  {m.placeholder ? <span className="todo">Year to be added</span> : <span className="tag">{m.period}</span>}
                </div>
                <p className="h3 mt-8">{m.title}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed">{m.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
