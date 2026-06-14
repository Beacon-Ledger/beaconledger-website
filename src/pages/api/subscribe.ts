export const prerender = false;

import type { APIRoute } from 'astro';

const BREVO_API_KEY = import.meta.env.BREVO_API_KEY as string;
const BREVO_LEAD_MAGNET_LIST_ID = Number(import.meta.env.BREVO_LEAD_MAGNET_LIST_ID);
const BREVO_NEWSLETTER_LIST_ID = Number(import.meta.env.BREVO_NEWSLETTER_LIST_ID);

// Optional: Brevo template ID for the lead-magnet welcome email
const BREVO_LEAD_MAGNET_TEMPLATE_ID = Number(import.meta.env.BREVO_LEAD_MAGNET_TEMPLATE_ID) || 0;

function isPlausibleEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

interface SubscribeBody {
  email: string;
  name?: string;
  list: 'lead-magnet' | 'newsletter' | 'ordinect-waitlist';
}

export const POST: APIRoute = async ({ request }) => {
  const headers = { 'Content-Type': 'application/json' };

  // Parse JSON body
  let body: SubscribeBody;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON body.' }),
      { status: 400, headers },
    );
  }

  const email = body.email?.trim() ?? '';
  const name = body.name?.trim() ?? '';
  const list = body.list;

  // Validate
  if (!email || !isPlausibleEmail(email)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'A valid email address is required.' }),
      { status: 400, headers },
    );
  }

  if (list !== 'lead-magnet' && list !== 'newsletter' && list !== 'ordinect-waitlist') {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid list type.' }),
      { status: 400, headers },
    );
  }

  // Check API key is configured
  if (!BREVO_API_KEY) {
    console.error('[subscribe] Missing BREVO_API_KEY env var');
    return new Response(
      JSON.stringify({ ok: false, error: 'Server configuration error.' }),
      { status: 500, headers },
    );
  }

  // Determine which Brevo list to add the contact to
  // TODO: Create a dedicated Brevo list for Ordinect waitlist signups.
  // For now, ordinect-waitlist maps to the lead magnet list (ID 3) as a temporary measure.
  const listId = list === 'lead-magnet'
    ? BREVO_LEAD_MAGNET_LIST_ID
    : list === 'ordinect-waitlist'
      ? (BREVO_LEAD_MAGNET_LIST_ID || 3)
      : BREVO_NEWSLETTER_LIST_ID;

  if (!listId) {
    console.error('[subscribe] Missing Brevo list ID for:', list);
    return new Response(
      JSON.stringify({ ok: false, error: 'Server configuration error.' }),
      { status: 500, headers },
    );
  }

  // 1. Create or update the contact in Brevo and add to the list
  try {
    const contactPayload: Record<string, unknown> = {
      email,
      listIds: [listId],
      updateEnabled: true, // update existing contacts instead of erroring
    };

    if (name) {
      contactPayload.attributes = { FIRSTNAME: name };
    }

    const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(contactPayload),
    });

    // Brevo returns 201 for new contact, 204 for updated contact
    if (!contactRes.ok && contactRes.status !== 204) {
      const errBody = await contactRes.text();
      console.error('[subscribe] Brevo contacts error:', contactRes.status, errBody);
      return new Response(
        JSON.stringify({ ok: false, error: 'Failed to subscribe. Please try again.' }),
        { status: 502, headers },
      );
    }
  } catch (err) {
    console.error('[subscribe] Brevo contacts fetch error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to subscribe. Please try again.' }),
      { status: 502, headers },
    );
  }

  // 2. For lead-magnet signups, trigger the welcome/delivery email template
  if (list === 'lead-magnet' && BREVO_LEAD_MAGNET_TEMPLATE_ID) {
    try {
      const emailPayload = {
        templateId: BREVO_LEAD_MAGNET_TEMPLATE_ID,
        to: [{ email, ...(name ? { name } : {}) }],
      };

      const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!emailRes.ok) {
        const errBody = await emailRes.text();
        console.error('[subscribe] Brevo template email error:', emailRes.status, errBody);
        // Don't fail the whole request -- the contact was still created
      }
    } catch (err) {
      console.error('[subscribe] Brevo template email fetch error:', err);
    }
  }

  return new Response(
    JSON.stringify({ ok: true }),
    { status: 200, headers },
  );
};
