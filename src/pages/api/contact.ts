export const prerender = false;

import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.SUPABASE_URL as string;
const SUPABASE_SERVICE_ROLE_KEY = import.meta.env.SUPABASE_SERVICE_ROLE_KEY as string;

const MAX_MESSAGE_LENGTH = 5000;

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

  return new Response(null, {
    status: 303,
    headers: { Location: '/thank-you' },
  });
};
