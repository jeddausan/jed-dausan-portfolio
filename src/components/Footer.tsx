import { profile } from '../content/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="rule border-t py-10">
      <div className="wrap flex flex-col justify-between gap-5 text-[15px] sm:flex-row sm:items-center">
        <p>
          <span className="font-semibold">{profile.name}</span>
          <span className="muted">, {profile.title}</span>
        </p>
        <div className="flex items-center gap-6">
          <SocialLinks />
          <a href="#home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="link">
            Back to top
          </a>
        </div>
      </div>
      <p className="wrap mt-4 text-[13px] text-ink-faint dark:text-night-soft">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
