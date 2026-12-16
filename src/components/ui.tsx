import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { asset, cn, scrollToId } from '../lib/utils';

type Tone = 'accent' | 'light' | 'dark';

/** Pill button with the arrow dot. `to` = route, `href` = anchor/URL, `section` = in-page scroll target. */
export function PillButton({
  children,
  tone = 'accent',
  to,
  href,
  section,
  external,
  download,
  onClick,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  to?: string;
  href?: string;
  section?: string;
  external?: boolean;
  download?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  const cls = cn('group pill-btn', `pill-btn-${tone}`, className);
  const inner = (
    <>
      {children}
      <span className={cn('arrow-dot', tone === 'accent' && 'bg-white text-accent')} aria-hidden>
        {external ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  const target = section ? `#${section}` : href;
  return (
    <a
      href={target}
      className={cls}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (section && scrollToId(section)) e.preventDefault();
      }}
    >
      {inner}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Two-column section header: label + heading on the left, a short lead on the right. */
export function SectionHead({
  kicker,
  title,
  lead,
  children,
  id,
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-12">
      <div>
        <p className="kicker">{kicker}</p>
        <h2 id={id} className="heading mt-3">
          {title}
        </h2>
      </div>
      {(lead || children) && (
        <div className="md:pt-9">
          {lead && <p className="lead max-w-[30rem]">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

/** Large rounded artwork panel, used for page-opening moments. */
export function Panel({
  image,
  children,
  className,
  tint,
}: {
  image: string;
  children: ReactNode;
  className?: string;
  /** Warm colour wash over a photo so white text stays readable. */
  tint?: boolean;
}) {
  return (
    <div className={cn('panel', className)}>
      <img
        src={asset(image)}
        alt=""
        aria-hidden
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      {tint && <div aria-hidden className="absolute inset-0 -z-10 bg-[#ff5c1a]/55 mix-blend-multiply" />}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 bg-gradient-to-r',
          tint ? 'from-black/55 via-black/25 to-black/10' : 'from-black/25 via-black/5 to-transparent',
        )}
      />
      {children}
    </div>
  );
}
