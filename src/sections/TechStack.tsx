import { techStack } from '../content/skills';
import { SectionHead } from '../components/ui';

export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="shell py-16 sm:py-24">
      <div className="inner">
        <SectionHead
          id="stack-title"
          kicker="Technology"
          title="The tools behind the work"
          lead="Proven enterprise technologies for business systems, and a modern web toolkit for new products."
        />
        <dl className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((g) => (
            <div key={g.title} className="surface rounded-[20px] p-6">
              <dt className="h3 text-[16px]">{g.title}</dt>
              <dd className="mt-4">
                <ul className="space-y-2 text-[14.5px]">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
