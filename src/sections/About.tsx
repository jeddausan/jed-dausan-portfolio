import { profile } from '../content/profile';
import { journey } from '../content/experience';
import { Section } from '../components/Section';

export function About() {
  return (
    <Section id="about" title="About" intro={profile.tagline}>
      <div className="max-w-[40rem] space-y-5 text-[1.075rem] leading-[1.7]">
        {profile.bio.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <h3 className="h3 mt-14">Areas of experience</h3>
      <ul className="mt-4 grid max-w-[40rem] grid-cols-1 gap-x-8 sm:grid-cols-2">
        {profile.focusAreas.map((a) => (
          <li key={a} className="rule border-b py-2.5 text-[16px]">
            {a}
          </li>
        ))}
      </ul>

      <h3 className="h3 mt-14">How I got here</h3>
      <ol className="mt-5 max-w-[44rem]">
        {journey.map((m, i) => (
          <li key={m.title} className="rule grid grid-cols-[3.5rem_1fr] gap-4 border-t py-5 sm:grid-cols-[6rem_1fr]">
            <span className="display text-[1.9rem] leading-none text-ink-faint dark:text-night-soft">{i + 1}</span>
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
                {m.title}
                {m.placeholder ? <span className="todo">Year to be added</span> : <span className="muted font-normal">{m.period}</span>}
              </p>
              <p className="muted mt-1.5 text-[16px] leading-relaxed">{m.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
