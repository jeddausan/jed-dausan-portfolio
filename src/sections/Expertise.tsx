import { expertise } from '../content/skills';
import { Section } from '../components/Section';

export function Expertise() {
  return (
    <Section
      id="expertise"
      title="Expertise"
      intro="Knowing how the warehouse runs, building the systems behind it, and shipping with modern tools."
    >
      <div className="grid gap-12 md:grid-cols-3 md:gap-0">
        {expertise.map((g, i) => (
          <div key={g.title} className={i === 0 ? 'md:pr-8' : i === expertise.length - 1 ? 'rule md:border-l md:pl-8' : 'rule md:border-l md:px-8'}>
            <h3 className="h3">{g.title}</h3>
            <p className="muted mt-3 text-[15.5px] leading-relaxed">{g.description}</p>
            <ul className="mt-5 space-y-2 text-[16px]">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
