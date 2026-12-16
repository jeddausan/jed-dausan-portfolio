import { approach } from "../content/skills";
import { SectionHead } from "../components/ui";

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="shell py-12 sm:py-16"
    >
      <div className="inner">
        <SectionHead
          id="approach-title"
          kicker="How I work"
          title="From the floor to working software"
          lead="A practical process that starts with how the work is really done, and keeps going after launch."
        />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((s, i) => (
            <li key={s.title} className="surface rounded-[20px] p-6">
              <span className="text-[12.5px] font-semibold text-accent dark:text-accent-soft">
                Step {i + 1}
              </span>
              <h3 className="h3 mt-6">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
