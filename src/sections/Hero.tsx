import { profile } from '../content/profile';
import { LocationLabel } from '../components/LocationLabel';
import { ResumeButton } from '../components/ResumeButton';
import { scrollToId } from '../lib/utils';

export function Hero() {
  return (
    <section id="home" className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20">
        <div className="max-w-[42rem]">
          <p className="text-lg font-medium text-ink-soft dark:text-night-soft">{profile.hero.greeting}</p>
          <h1 className="display mt-4 text-[3rem] text-balance sm:text-[4.4rem] lg:text-[4.8rem]">{profile.hero.headline}</h1>
          <p className="mt-7 max-w-[34rem] text-[1.15rem] leading-relaxed text-ink-soft dark:text-night-soft">
            {profile.hero.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" onClick={(e) => scrollToId('projects') && e.preventDefault()} className="btn btn-primary">
              View my projects
            </a>
            <a href="#contact" onClick={(e) => scrollToId('contact') && e.preventDefault()} className="btn btn-secondary">
              Contact me
            </a>
            <ResumeButton />
          </div>
          {profile.availability.show && (
            <p className="mt-8 flex items-center gap-2.5 text-[15px] text-ink-soft dark:text-night-soft">
              <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability.label}
            </p>
          )}
        </div>
        <div className="mx-auto w-full max-w-[400px] lg:mt-3">
          <LocationLabel />
        </div>
      </div>
    </section>
  );
}
