import { navLinks } from '../content/site';
import { profile } from '../content/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="shell pt-10 pb-3 sm:pb-5">
      <div className="rounded-[28px] bg-[#0b0c10] px-6 py-10 text-white/70 sm:rounded-[36px] sm:px-14 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-[20px] font-semibold tracking-tight text-white">{profile.name}</p>
            <p className="mt-2 max-w-[24rem] text-[14.5px]">{profile.brandStatement}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[13px] font-semibold text-white">Explore</p>
            <ul className="mt-3 space-y-1.5 text-[14.5px]">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`${import.meta.env.BASE_URL}#${l.id}`} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[13px] font-semibold text-white">Elsewhere</p>
            <SocialLinks light className="mt-3 flex-col gap-y-1.5 text-[14.5px]" />
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-[13px] text-white/50">
          © {new Date().getFullYear()} {profile.fullName}. All rights reserved. Stock photos from{' '}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
            Pexels
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
