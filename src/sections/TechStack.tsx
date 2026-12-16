import { techStack } from "../content/skills";
import { SectionHead } from "../components/ui";

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="shell py-12 sm:py-16"
    >
      <div className="inner">
        <SectionHead
          id="stack-title"
          kicker="Technology"
          title="The tools behind the work"
          lead="Proven enterprise technologies for business systems, and a modern web toolkit for new products."
        />
        <dl className="surface mt-10 grid gap-x-8 gap-y-8 rounded-[22px] p-6 sm:grid-cols-2 sm:p-9 lg:grid-cols-4">
          {techStack.map((g) => (
            <div
              key={g.title}
              className="lg:border-l lg:border-line lg:pl-8 lg:first:border-l-0 lg:first:pl-0 dark:lg:border-dline"
            >
              <dt className="h3 text-[16px]">{g.title}</dt>
              <dd className="mt-4">
                <ul className="space-y-2 text-[14.5px]">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className="h-1 w-1 rounded-full bg-accent"
                      />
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
