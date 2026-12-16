import { experience } from '../content/experience';
import { asset } from '../lib/utils';
import { SectionHead } from '../components/ui';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="shell py-16 sm:py-24">
      <div className="inner">
        <SectionHead
          id="experience-title"
          kicker="Experience"
          title="Operations and IT, side by side"
          lead="A career on both sides of the business: running warehouse and inventory operations, and developing the systems that support them."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div aria-hidden className="relative hidden min-h-[24rem] overflow-hidden rounded-[22px] lg:block">
            <img src={asset('images/art/about.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <ol className="space-y-3">
            {experience.map((e, i) => (
              <li key={i} className="surface rounded-[20px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[13px] font-semibold text-accent dark:text-accent-soft">
                    {e.placeholder ? 'Company to be added' : e.company}
                    {e.location ? <span className="font-normal faint">, {e.location}</span> : null}
                  </p>
                  {e.placeholder ? <span className="todo shrink-0">Dates to be added</span> : <span className="tag shrink-0">{e.period}</span>}
                </div>
                <h3 className="h3 mt-2">{e.position}</h3>
                {e.responsibilities.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-[14.5px] leading-relaxed marker:text-ink-faint">
                    {e.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
                {e.achievements.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-[14.5px] leading-relaxed marker:text-accent">
                    {e.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
                {e.technologies.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {e.technologies.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
