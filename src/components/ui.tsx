import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { asset, cn, scrollToId } from "../lib/utils";

type Tone = "accent" | "light" | "dark";

/** Pill button with the arrow dot. `to` = route, `href` = anchor/URL, `section` = in-page scroll target. */
export function PillButton({
  children,
  tone = "accent",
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
  const cls = cn("group pill-btn", `pill-btn-${tone}`, className);
  const inner = (
    <>
      {children}
      <span
        className={cn("arrow-dot", tone === "accent" && "bg-white text-accent")}
        aria-hidden
      >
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
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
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
    <div className={cn("panel", className)}>
      <img
        src={asset(image)}
        alt=""
        aria-hidden
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      {tint && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[#ff5c1a]/55 mix-blend-multiply"
        />
      )}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-gradient-to-r",
          tint
            ? "from-black/55 via-black/25 to-black/10"
            : "from-black/25 via-black/5 to-transparent",
        )}
      />
      {tint && <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />}
      {children}
    </div>
  );
}

/**
 * Photo banner that opens a major section. It carries the section's real heading,
 * so no second header is repeated underneath.
 */
export function SectionBanner({
  image,
  kicker,
  word,
  title,
  titleId,
  lead,
  tint = true,
}: {
  image: string;
  kicker: string;
  /** Large display word (decorative). */
  word: string;
  title: ReactNode;
  titleId: string;
  lead?: ReactNode;
  tint?: boolean;
}) {
  return (
    <Panel image={image} tint={tint} className="min-h-[19rem] sm:min-h-[22rem]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-black/60 via-black/15 to-transparent" />
      <div className="inner grid min-h-[inherit] items-end gap-6 py-9 sm:py-12 md:grid-cols-[1.25fr_1fr] md:gap-10">
        <div>
          <p className="text-[15px] font-semibold text-white/85">{kicker}</p>
          <p
            aria-hidden
            className="mt-2 text-[3.4rem] leading-none font-bold tracking-[-0.045em] sm:text-[6rem]"
          >
            {word}
          </p>
        </div>
        <div className="max-w-[26rem] md:justify-self-end">
          <h2
            id={titleId}
            className="text-[1.45rem] leading-[1.15] font-semibold tracking-[-0.02em] text-balance sm:text-[1.75rem]"
          >
            {title}
          </h2>
          {lead && (
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">
              {lead}
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}
