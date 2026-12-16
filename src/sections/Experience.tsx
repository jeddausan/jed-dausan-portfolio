import { experience } from '../content/experience';
import { Section } from '../components/Section';

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Two sides of the same business: running warehouse and inventory operations, and building the systems that support them."
    >
      <ol>
        {experience.map((e, i) => (
          <li key={i} className="rule grid gap-x-8 gap-y-3 border-t py-8 first:border-t-0 first:pt-0 md:grid-cols-[11rem_minmax(0,1fr)]">
            <div className="text-[15px]">
              {e.placeholder ? <span className="todo">Dates to be added</span> : <span className="muted">{e.period}</span>}
            </div>
            <div>
              <h3 className="h3">{e.position}</h3>
              <p className="mt-1 text-[16px] font-medium">
                {e.placeholder ? <span className="muted italic">Company to be added</span> : e.company}
                {e.location ? <span className="muted font-normal">, {e.location}</span> : null}
              </p>
              {e.responsibilities.length > 0 && (
                <ul className="mt-4 max-w-[40rem] list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed marker:text-ink-faint">
                  {e.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
              {e.achievements.length > 0 && (
                <>
                  <p className="mt-5 text-[15px] font-semibold">Results</p>
                  <ul className="mt-2 max-w-[40rem] list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed marker:text-ink-faint">
                    {e.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </>
              )}
              {e.technologies.length > 0 && (
                <p className="mt-4 text-[14px] text-ink-faint dark:text-night-soft">Worked with {e.technologies.join(', ')}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
