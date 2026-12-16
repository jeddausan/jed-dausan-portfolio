import { contact } from '../content/profile';
import { asset, cn, scrollToId } from '../lib/utils';

/**
 * "Download resume" when a resume file is configured; otherwise "Request resume",
 * which takes the visitor to the contact form with a pre-filled message (never a dead link).
 */
export function ResumeButton({ className, variant = 'secondary' }: { className?: string; variant?: 'secondary' | 'link' }) {
  const cls = variant === 'link' ? cn('link', className) : cn('btn btn-secondary', className);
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
