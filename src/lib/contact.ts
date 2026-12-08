// Sends contact form messages through Web3Forms (https://web3forms.com).
// Free plan, no backend needed: the access key is public by design and the
// free tier only accepts submissions from the browser, so this runs client-side.
// Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local and in Vercel.

const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15000;

export type ContactErrorReason = 'notConfigured' | 'rateLimited' | 'failed';

export class ContactError extends Error {
  constructor(public reason: ContactErrorReason, message: string) {
    super(message);
    this.name = 'ContactError';
  }
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  botcheck?: boolean;
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    throw new ContactError(
      'notConfigured',
      'NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set, so the contact form has nowhere to send messages.',
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New portfolio message from ${payload.name}`,
        from_name: 'Portfolio contact form',
        replyto: payload.email,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        botcheck: payload.botcheck ?? false,
      }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: boolean; message?: string; body?: { message?: string } }
      | null;

    if (res.status === 429) {
      throw new ContactError('rateLimited', data?.message ?? 'Too many requests');
    }
    if (!res.ok || !data?.success) {
      throw new ContactError(
        'failed',
        data?.body?.message ?? data?.message ?? `Request failed with status ${res.status}`,
      );
    }
  } catch (err) {
    if (err instanceof ContactError) throw err;
    throw new ContactError('failed', err instanceof Error ? err.message : String(err));
  } finally {
    clearTimeout(timer);
  }
}
