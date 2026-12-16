import { Loader2 } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { contact } from '../content/profile';
import { site } from '../content/site';
import { ResumeButton } from '../components/ResumeButton';
import { Section } from '../components/Section';
import { SocialLinks } from '../components/SocialLinks';
import {
  LIMITS,
  looksLikeSpam,
  mailtoHref,
  sendContact,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from '../lib/contact';
import { cn } from '../lib/utils';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured';
const empty: ContactFields = { name: '', email: '', subject: '', message: '', company: '' };

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[15px] font-semibold">
        {label}
        {optional && <span className="text-[13px] font-normal text-ink-faint">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[14px] font-medium text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err?: string) =>
  cn(
    'w-full rounded-[4px] border bg-stock px-3.5 py-3 text-[16px] text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-signal focus:ring-1 focus:ring-signal dark:bg-night-raised dark:text-night-ink dark:focus:border-night-signal dark:focus:ring-night-signal',
    err ? 'border-rose-600' : 'border-ink/25 dark:border-night-rule',
  );

export function ContactForm({ endpoint = site.formEndpoint }: { endpoint?: string | null }) {
  const [fields, setFields] = useState<ContactFields>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());

  const set = (k: keyof ContactFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // The resume button may pre-fill the message directly in the DOM.
    const form = e.currentTarget;
    const current = { ...fields, message: (form.elements.namedItem('message') as HTMLTextAreaElement).value };
    const v = validateContact(current);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (looksLikeSpam(current, startedAt.current)) {
      // Silently pretend nothing happened for bots; humans who were too fast just retry.
      setStatus('error');
      return;
    }
    if (!endpoint) {
      setStatus('unconfigured');
      return;
    }
    setStatus('sending');
    try {
      await sendContact(endpoint, current);
      setStatus('sent');
      setFields(empty);
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rule border-t-2 border-ink py-8 dark:border-night-ink">
        <h3 className="h3">Message sent</h3>
        <p className="muted mt-2">Thanks for getting in touch. I’ll reply to the email address you gave.</p>
        <button type="button" className="btn btn-secondary mt-6" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative max-w-[40rem] space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={fields.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputCls(errors.name)}
            placeholder="Your name"
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={fields.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputCls(errors.email)}
            placeholder="you@company.com"
          />
        </Field>
      </div>
      <Field id="contact-subject" label="Subject" optional error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          maxLength={LIMITS.subject}
          value={fields.subject}
          onChange={set('subject')}
          className={inputCls(errors.subject)}
          placeholder="Project, role or collaboration"
        />
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={LIMITS.message}
          defaultValue=""
          onChange={set('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(inputCls(errors.message), 'resize-y')}
          placeholder="Tell me a bit about what you’re working on…"
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={set('company')} />
      </div>

      {status === 'error' && (
        <p role="alert" className="border-l-2 border-rose-600 py-1 pl-3 text-[15px] text-rose-800 dark:text-rose-300">
          <span>
            Your message wasn’t sent. Try again in a moment
            {contact.email ? (
              <>
                , or{' '}
                <a className="font-semibold underline" href={mailtoHref(contact.email, fields)}>
                  email me directly
                </a>
              </>
            ) : null}
            .
          </span>
        </p>
      )}
      {status === 'unconfigured' && (
        <p role="alert" className="border-l-2 border-amber-500 py-1 pl-3 text-[15px] text-amber-900 dark:text-amber-200">
          <span>
            This form isn’t connected yet, so your message wasn’t sent.
            {contact.email ? (
              <>
                {' '}
                <a className="font-semibold underline" href={mailtoHref(contact.email, fields)}>
                  Send it by email instead
                </a>
                .
              </>
            ) : (
              <> Reach me through one of the links on this page instead.</>
            )}
          </span>
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          'Send message'
        )}
      </button>
    </form>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      title="Get in touch"
      intro="Have an operational problem, a system to modernize, or an idea for a digital product? Tell me about it."
    >
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <ContactForm />
        <aside className="space-y-6 text-[16px]">
          {contact.email && (
            <div>
              <p className="font-semibold">Email</p>
              <a href={`mailto:${contact.email}`} className="link mt-1 inline-block">
                {contact.email}
              </a>
            </div>
          )}
          <div>
            <p className="font-semibold">Elsewhere</p>
            <SocialLinks className="mt-2" />
          </div>
          <div>
            <p className="font-semibold">Resume</p>
            <ResumeButton variant="link" className="mt-1 inline-block" />
          </div>
        </aside>
      </div>
    </Section>
  );
}
