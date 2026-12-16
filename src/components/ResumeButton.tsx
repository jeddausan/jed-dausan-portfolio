import { contact } from '../content/profile';
import { asset, cn, scrollToId } from '../lib/utils';

const styles = {
  link: 'link',
  'ghost-light': 'inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-[14.5px] font-semibold text-white transition-colors hover:border-white/70',
  ghost:
    'inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-[14.5px] font-semibold text-ink transition-colors hover:border-ink/50 dark:border-white/20 dark:text-dink dark:hover:border-white/50',
};

/**
 * "Download resume" when a resume file is configured; otherwise "Request resume",
 * which takes the visitor to the contact form with a pre-filled message (never a dead link).
 */
export function ResumeButton({ className, variant = 'ghost' }: { className?: string; variant?: keyof typeof styles }) {
  const cls = cn(styles[variant], className);
  if (contact.resume) {
    return (
      <a href={asset(contact.resume)} download className={cls}>
        Download resume
      </a>
    );
  }
  return (
    <a
      href="#contact"
      onClick={(e) => {
        if (scrollToId('contact')) e.preventDefault();
        const field = document.getElementById('contact-message') as HTMLTextAreaElement | null;
        if (field && !field.value) field.value = 'Hi Jed, could you send me a copy of your resume?';
      }}
      className={cls}
    >
      Request resume
    </a>
  );
}
