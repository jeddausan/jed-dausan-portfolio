import { expertise } from "../content/skills";
import { PillButton, SectionHead } from "../components/ui";

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="shell py-12 sm:py-16"
    >
      <div className="inner">
        <SectionHead
          id="expertise-title"
          kicker="Expertise"
          title="What I can help you with"
          lead="From the warehouse floor to the database: running operations, building the systems behind them, and shipping with modern tools."
        >
          <div className="mt-6">
            <PillButton section="contact" tone="dark">
              Start a conversation
            </PillButton>
          </div>
        </SectionHead>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {expertise.map((g) => (
            <article
              key={g.title}
              className="surface flex flex-col rounded-[20px] p-7"
            >
              <span
                aria-hidden
                className="h-[3px] w-14 rounded-full bg-accent"
              />
              <h3 className="h3 mt-10 text-[20px]">{g.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed">
                {g.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
