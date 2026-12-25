'use client';

import { useRef, useState, type FormEvent } from 'react';

// Netlify only accepts form posts on a static file when using the Next.js runtime.
const ENDPOINT = '/__forms.html';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const MESSAGES: Record<Status, string> = {
  idle: '',
  sending: 'Sending…',
  sent: 'Your message was sent.',
  failed: 'Your message was not sent. Please try again.',
};

const LABEL = 'flex flex-col gap-2 text-base';
const FIELD =
  'w-full rounded-[10px] border border-field bg-surface px-3.5 py-[13px] text-[17px] leading-[1.45] text-ink';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  // State updates too late to stop a second submit in the same tick.
  const inFlight = useRef(false);
  const sending = status === 'sending';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;

    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    setStatus('sending');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Form post failed with ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form
      name="contact"
      method="post"
      action={ENDPOINT}
      onSubmit={handleSubmit}
      className="flex flex-col gap-[18px]"
    >
      <input type="hidden" name="form-name" value="contact" />
      <div hidden>
        <label>
          Leave this empty
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className={LABEL}>
        Name
        <input
          className={FIELD}
          type="text"
          name="name"
          autoComplete="name"
          maxLength={100}
          required
          readOnly={sending}
        />
      </label>
      <label className={LABEL}>
        Email
        <input
          className={FIELD}
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
          readOnly={sending}
        />
      </label>
      <label className={LABEL}>
        Message
        <textarea
          className={`${FIELD} resize-y`}
          name="message"
          rows={4}
          maxLength={5000}
          required
          readOnly={sending}
        />
      </label>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={sending}
          className="min-h-12 rounded-[10px] bg-ink px-6 text-base font-medium text-page disabled:cursor-default disabled:opacity-60"
        >
          Send message
        </button>
        <span role="status" className="text-base text-muted">
          {MESSAGES[status]}
        </span>
      </div>
    </form>
  );
}
