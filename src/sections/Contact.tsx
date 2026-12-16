import { Loader2 } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { contact } from '../content/profile';
import { site } from '../content/site';
import { Panel, PillButton } from '../components/ui';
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
import { asset, cn } from '../lib/utils';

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
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[14px] font-medium strong">
        {label}
        {optional && <span className="text-[13px] font-normal faint">Optional</span>}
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
    'w-full rounded-xl border bg-page px-4 py-3 text-[16px] text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-accent focus:ring-4 focus:ring-accent/15 dark:bg-dcard-2 dark:text-dink dark:placeholder:text-dfaint',
    err ? 'border-rose-500' : 'border-transparent',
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
      <div role="status" className="surface rounded-[22px] p-8">
        <h3 className="h3">Message sent</h3>
        <p className="mt-2">Thanks for getting in touch. I’ll reply to the email address you gave.</p>
        <button type="button" className="pill-btn pill-btn-dark mt-6 pr-5" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="surface relative space-y-5 rounded-[22px] p-6 sm:p-8" aria-label="Contact form">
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
        <p role="alert" className="rounded-lg bg-rose-500/10 px-3.5 py-2.5 text-[14.5px] text-rose-800 dark:text-rose-300">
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
        <p role="alert" className="rounded-lg bg-amber-500/10 px-3.5 py-2.5 text-[14.5px] text-amber-900 dark:text-amber-200">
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

      <button type="submit" className="pill-btn pill-btn-accent w-full justify-center pr-5" disabled={status === 'sending'}>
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
    <section id="contact" aria-labelledby="contact-title" className="py-10 sm:py-16">
      <div className="shell">
        <Panel image="images/art/contact.webp" className="min-h-[22rem] sm:min-h-[26rem]">
          <div className="inner grid min-h-[inherit] items-end gap-6 py-10 sm:py-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-[15px] font-semibold text-accent-soft">Get in touch</p>
              <p aria-hidden className="mt-2 text-[3.4rem] leading-none font-semibold tracking-[-0.04em] sm:text-[6rem]">
                Contact
              </p>
            </div>
            <p className="max-w-[20rem] text-[1.15rem] leading-snug font-semibold md:justify-self-end">
              Let’s build something that works. Start the conversation today.
            </p>
          </div>
        </Panel>
      </div>

      <div className="shell pt-16 sm:pt-24">
        <div className="inner grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <p className="kicker">Contact me</p>
            <h2 id="contact-title" className="heading mt-3">
              Let’s create something useful together
            </h2>
            <p className="lead mt-6 max-w-[28rem]">
              Whether it’s an operational problem, a system to modernize or a new product idea, I’d like to hear about it.
            </p>
            <div className="mt-8 space-y-4 text-[15px]">
              {contact.email && (
                <p>
                  <span className="block text-[13px] faint">Email</span>
                  <a href={`mailto:${contact.email}`} className="link">
                    {contact.email}
                  </a>
                </p>
              )}
              <div>
                <span className="block text-[13px] faint">Elsewhere</span>
                <SocialLinks className="mt-1" />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {contact.resume && (
                <PillButton href={asset(contact.resume)} download tone="dark">
                  Download resume
                </PillButton>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
