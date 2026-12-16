import { contact } from '../content/profile';
import { cn } from '../lib/utils';

export function getSocialLinks() {
  const s = contact.socials;
  return [
    s.linkedin && { label: 'LinkedIn', href: s.linkedin },
    s.github && { label: 'GitHub', href: s.github },
    s.facebook && { label: 'Facebook', href: s.facebook },
    s.x && { label: 'X', href: s.x },
  ].filter(Boolean) as { label: string; href: string }[];
}

export function SocialLinks({ className, light }: { className?: string; light?: boolean }) {
  const links = getSocialLinks();
  if (links.length === 0) return null;
  return (
    <ul className={cn('flex flex-wrap gap-x-5 gap-y-1', className)}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('font-medium underline-offset-4 hover:underline', light ? 'text-white/80 hover:text-white' : 'strong')}
          >
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
