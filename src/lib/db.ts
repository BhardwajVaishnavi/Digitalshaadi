import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from './env';
import type { BumpId, Product } from './pricing';
import type { WeddingData } from './schema';

/**
 * Server-only database access through the Supabase service role.
 * Row Level Security is on with no policies, so nothing is readable from the browser.
 */

export type Tracking = {
  utm?: Record<string, string>;
  fbp?: string;
  fbc?: string;
  sourceUrl?: string;
  userAgent?: string;
  ip?: string;
};

export type ProjectRow = {
  id: string;
  template_slug: string;
  data: WeddingData;
  contact_name: string;
  phone: string;
  email: string | null;
  account_id: string | null;
  whatsapp_consent: boolean;
  tracking: Tracking;
  created_at: string;
};

export type Deliverable = {
  kind: 'IMAGE' | 'PDF' | 'VIDEO';
  label: string;
  /** Path inside the private "deliverables" bucket. */
  path?: string;
  /** External URL (manually attached or third-party rendered video). */
  url?: string;
};

export type OrderStatus = 'CREATED' | 'PAID';
export type Fulfilment = 'PENDING' | 'RENDERING' | 'VIDEO_PENDING' | 'DELIVERED' | 'MANUAL' | 'FAILED';

export type OrderRow = {
  id: string;
  project_id: string;
  access_token: string;
  product: Product;
  bumps: BumpId[];
  amount_paise: number;
  status: OrderStatus;
  cashfree_order_id: string;
  cf_payment_id: string | null;
  paid_at: string | null;
  fulfilment: Fulfilment;
  fulfil_started_at: string | null;
  fulfil_attempts: number;
  video_status: 'PENDING' | 'RENDERING' | 'DONE' | 'FAILED';
  video_started_at: string | null;
  video_attempts: number;
  deliverables: Deliverable[];
  /** Current version of the invitation; each correction adds one. */
  version: number;
  /** Files, versions and history are available until this time (payment + 60 days). */
  expires_at: string | null;
  files_deleted_at: string | null;
  /** When the one checkout reminder was sent (unpaid orders). */
  reminded_at: string | null;
  /** When the "files will be removed soon" email was sent. */
  expiry_notice_at: string | null;
  meta: Record<string, unknown>;
  created_at: string;
};

export type OrderVersionRow = {
  id: string;
  order_id: string;
  version: number;
  data: WeddingData;
  template_slug: string;
  deliverables: Deliverable[];
  replaced_by: 'customer' | 'team';
  created_at: string;
};

export type AccountRow = { id: string; email: string; created_at: string; last_login_at: string | null };

export type LeadKind = 'PRINT_SAMPLE' | 'PRINT_CARDS' | 'GIFT_BOX' | 'PRODUCTION' | 'ADDON';
export type LeadRow = {
  id: string;
  project_id: string;
  order_id: string | null;
  kind: LeadKind;
  details: Record<string, unknown>;
  score: number;
  status: string;
  /** What the upsell was sold for, recorded by the team when the lead is marked WON. */
  won_value_paise: number | null;
  notes: string | null;
  created_at: string;
};

let client: SupabaseClient | undefined;

/**
 * Every database read must hit the database. While rendering a page, the framework
 * remembers identical GET requests and replays the first answer, so reading an order,
 * marking it paid, then reading it again would return the stale unpaid copy.
 * Giving each request its own abort signal (and no-store) switches that off.
 */
const freshFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: 'no-store', signal: init?.signal ?? new AbortController().signal });

export function db(): SupabaseClient {
  if (!client) {
    client = createClient(env.supabaseUrl(), env.supabaseServiceKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: freshFetch },
    });
  }
  return client;
}

export const BUCKET_DELIVERABLES = 'deliverables';
export const BUCKET_UPLOADS = 'uploads';

export async function getOrder(id: string): Promise<OrderRow | null> {
  const { data, error } = await db().from('orders').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(`getOrder: ${error.message}`);
  return (data as OrderRow | null) ?? null;
}

export async function getProject(id: string): Promise<ProjectRow | null> {
  const { data, error } = await db().from('projects').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(`getProject: ${error.message}`);
  return (data as ProjectRow | null) ?? null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: string) => UUID.test(v);
