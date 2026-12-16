import { profile } from '../content/profile';
import { journey } from '../content/experience';
import { SectionHead } from '../components/ui';
import { ResumeButton } from '../components/ResumeButton';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-16 sm:py-24">
      <div className="inner">
        <SectionHead
          id="about-title"
          kicker="About me"
          title="Where business operations meet technology"
          lead="I understand how the work really gets done on the floor, and I build the software that makes it easier."
        >
          <div className="mt-6 max-w-[34rem] space-y-4 text-[15.5px] leading-[1.75]">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-7">
            <ResumeButton />
          </div>
        </SectionHead>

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
                <span className="text-[12.5px] font-semibold text-accent dark:text-accent-soft">0{i + 1}</span>
                {m.placeholder ? <span className="todo">Year to be added</span> : <span className="tag">{m.period}</span>}
              </div>
              <p className="h3 mt-8">{m.title}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed">{m.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
