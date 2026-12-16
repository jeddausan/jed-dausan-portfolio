import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

/**
 * Every section shares one structure: the heading sits in a narrow left column
 * (like the index edge of a binder), the content runs in the wide right column.
 */
export function Section({
  id,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('rule border-t py-20 sm:py-28', className)}>
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-16">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={`${id}-title`} className="h2">
            {title}
          </h2>
          {intro && <p className="muted mt-5 max-w-[30rem] text-[16px] leading-relaxed">{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
