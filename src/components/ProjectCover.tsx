import { Boxes, Clapperboard, Globe, QrCode, ScanBarcode, Utensils } from 'lucide-react';
import type { Project } from '../content/types';
import { asset, cn } from '../lib/utils';

const icons: Record<string, typeof Boxes> = {
  'enterprise-management-system': QrCode,
  'ems-web-application': Globe,
  'pda-rack-location-management': ScanBarcode,
  bumpbites: Utensils,
  'ai-video-content-generator': Clapperboard,
};

/** Real screenshot if available, otherwise the project's abstract cover art with its icon. */
export function ProjectCover({ project, className, large }: { project: Project; className?: string; large?: boolean }) {
  if (project.images.length > 0) {
    return (
      <img
        src={asset(project.images[0])}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className={cn('h-full w-full object-cover', className)}
      />
    );
  }
  const Icon = icons[project.slug] ?? Boxes;
  return (
    <div role="img" aria-label={`${project.title} cover`} className={cn('relative h-full w-full bg-[#0b0c10]', className)}>
      {project.cover && (
        <img src={asset(project.cover)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <Icon
        aria-hidden
        strokeWidth={1.25}
        className={cn('absolute right-[8%] text-white/85', large ? 'top-[22%] h-28 w-28 opacity-60 sm:h-40 sm:w-40' : 'bottom-[10%] h-20 w-20 sm:h-24 sm:w-24')}
      />
    </div>
  );
}
