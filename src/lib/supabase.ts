import { createClient } from '@supabase/supabase-js';

// These are public (anon) keys — safe to embed as build-time constants.
// The SUPABASE_URL and SUPABASE_ANON_KEY env vars in .env.local are the
// canonical source; values below are fallback literals for the website's
// own Supabase project (beacon - Staging, cwvcnnmpnqnltwswnayu).
const WEBSITE_SUPABASE_URL = 'https://cwvcnnmpnqnltwswnayu.supabase.co';
const WEBSITE_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3dmNubm1wbnFubHR3c3duYXl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA2MTMwMzUsImV4cCI6MjA4NjE4OTAzNX0.v63ntpl29RBGb2mprT8AM6t276i37vI2D0JSBDmlZok';

const supabaseUrl = (import.meta.env.SUPABASE_URL as string) || WEBSITE_SUPABASE_URL;
const supabaseAnonKey =
  (import.meta.env.SUPABASE_ANON_KEY as string) || WEBSITE_SUPABASE_ANON_KEY;

// Guard: ensure we're always using the website's own project, not a parent
// project's env vars (e.g. from Beacon & Ledger/.env which shares these names).
const resolvedUrl =
  supabaseUrl === WEBSITE_SUPABASE_URL ? supabaseUrl : WEBSITE_SUPABASE_URL;
const resolvedKey =
  supabaseUrl === WEBSITE_SUPABASE_URL ? supabaseAnonKey : WEBSITE_SUPABASE_ANON_KEY;

export const supabase = createClient(resolvedUrl, resolvedKey);

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body_html: string;
  source_url: string | null;
  source_name: string | null;
  tags: string[];
  published_at: string;
  created_at: string;
}
