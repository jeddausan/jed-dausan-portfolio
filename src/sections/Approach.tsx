import { approach } from '../content/skills';
import { Section } from '../components/Section';

export function Approach() {
  return (
    <Section
      id="approach"
      title="How I work"
      intro="It starts with how the work is really done on the floor, and it keeps going after launch."
    >
      <ol className="grid gap-x-10 sm:grid-cols-2">
        {approach.map((s, i) => (
          <li key={s.title} className="rule grid grid-cols-[3rem_1fr] gap-3 border-t py-6">
            <span className="display text-[2.2rem] leading-[0.9] text-signal dark:text-night-signal">{i + 1}</span>
            <div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="muted mt-1.5 text-[15.5px] leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
