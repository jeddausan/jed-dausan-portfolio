import { techStack } from '../content/skills';
import { Section } from '../components/Section';

export function TechStack() {
  return (
    <Section
      id="stack"
      title="Technology"
      intro="Proven enterprise tools for business systems, and a modern web toolkit for new products."
    >
      <dl className="border-t-2 border-ink dark:border-night-ink">
        {techStack.map((g) => (
          <div key={g.title} className="rule grid gap-x-8 gap-y-2 border-b py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <dt className="font-semibold">{g.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="tag text-[14px]">
                    {t}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
