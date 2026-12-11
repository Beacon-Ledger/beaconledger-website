export const prerender = false;

import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { serverEnv } from '../../lib/server-env';

const SUPABASE_URL = (serverEnv('SUPABASE_URL') ?? '');
const SUPABASE_SERVICE_ROLE_KEY = (serverEnv('SUPABASE_SERVICE_ROLE_KEY') ?? '');

const BREVO_API_KEY = (serverEnv('BREVO_API_KEY') ?? '');
// Where new contact messages are emailed, and the Brevo-verified sender.
const NOTIFY_EMAIL = 'hello@beaconledger.com';

const MAX_MESSAGE_LENGTH = 5000;

/**
 * Email a copy of a new contact message to the inbox via Brevo.
 * Never throws: the message is already saved in Supabase, so a failed
 * email must not show the visitor an error.
 */
async function notifyByEmail(name: string, email: string, message: string, page: string | null) {
  if (!BREVO_API_KEY) {
    console.error('[contact] Missing BREVO_API_KEY env var; email alert not sent');
    return;
  }
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'Beacon & Ledger website', email: NOTIFY_EMAIL },
        to: [{ email: NOTIFY_EMAIL }],
        replyTo: { email, name },
        subject: `New website enquiry from ${name}`.slice(0, 150),
        textContent: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Page: ${page ?? 'not recorded'}`,
          '',
          message,
          '',
          'Reply to this email to answer them directly.',
        ].join('\n'),
      }),
    });
    if (!res.ok) {
      console.error('[contact] Brevo email error:', res.status, await res.text());
    }
  } catch (err) {
    console.error('[contact] Brevo email fetch error:', err);
  }
}

function isPlausibleEmail(email: string): boolean {
  // RFC-lightweight check: local@domain.tld pattern
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export const POST: APIRoute = async ({ request }) => {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return new Response(null, {
      status: 303,
      headers: { Location: '/contact?error=1' },
    });
  }

  const name    = (formData.get('name')    as string | null)?.trim() ?? '';
  const email   = (formData.get('email')   as string | null)?.trim() ?? '';
  const message = (formData.get('message') as string | null)?.trim() ?? '';
  const honeypot = (formData.get('_gotcha') as string | null) ?? '';

  // Honeypot: silently accept-and-drop bot submissions
  if (honeypot.length > 0) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/thank-you' },
    });
  }

  // Validation
  if (!name || !email || !message) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/contact?error=1' },
    });
  }
  if (!isPlausibleEmail(email)) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/contact?error=1' },
    });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/contact?error=1' },
    });
  }

  // Capture optional page + UTM fields
  const page = (formData.get('page') as string | null)?.trim() || null;
  const utmSource   = formData.get('utm_source')   as string | null;
  const utmMedium   = formData.get('utm_medium')   as string | null;
  const utmCampaign = formData.get('utm_campaign') as string | null;
  const utmContent  = formData.get('utm_content')  as string | null;
  const utmTerm     = formData.get('utm_term')     as string | null;

  const utm: Record<string, string> = {};
  if (utmSource)   utm.source   = utmSource;
  if (utmMedium)   utm.medium   = utmMedium;
  if (utmCampaign) utm.campaign = utmCampaign;
  if (utmContent)  utm.content  = utmContent;
  if (utmTerm)     utm.term     = utmTerm;

  // Insert via service role — never exposed client-side
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.from('contact_messages').insert({
    name,
    email,
    message,
    page: page || null,
    utm: Object.keys(utm).length > 0 ? utm : null,
  });

  if (error) {
    console.error('[contact] Supabase insert error:', error.message);
    return new Response(null, {
      status: 303,
      headers: { Location: '/contact?error=1' },
    });
  }

  await notifyByEmail(name, email, message, page);

  return new Response(null, {
    status: 303,
    headers: { Location: '/thank-you' },
  });
};
