/**
 * Billing for the DMS workspace (Stripe).
 *
 * POST /.netlify/functions/billing   Authorization: Bearer <Supabase access token of a signed-in, approved user>
 *   {"action":"status"}                       -> subscription summary + payment history + failing flag
 *   {"action":"portal","flow":"manage"|"update_card"|"cancel"|"switch_plan","returnUrl":"https://..."}
 *                                             -> {"url": "<Stripe customer portal link>"}
 *
 * Env vars (Netlify): STRIPE_SECRET_KEY (a restricted key is enough: Customers, Subscriptions, PaymentIntents read
 * + Customer portal write), optional STRIPE_CUSTOMER_ID, plus the existing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.
 */
const STRIPE = 'https://api.stripe.com/v1';
const DEFAULT_CUSTOMER = 'cus_VT30bpZUvShOV3';

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });

async function stripe(path, { method = 'GET', params } = {}) {
  const key = process.env.STRIPE_SECRET_KEY;
  const url = method === 'GET' && params ? `${STRIPE}${path}?${new URLSearchParams(params)}` : `${STRIPE}${path}`;
  const res = await fetch(url, {
    method,
    headers: { authorization: `Bearer ${key}`, ...(method === 'POST' ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
    body: method === 'POST' ? new URLSearchParams(params || {}) : undefined,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body?.error?.message || `Stripe ${res.status}`);
  return body;
}

// Only signed-in, approved workspace users may see billing or open the portal.
async function authorise(req) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const u = await fetch(`${base}/auth/v1/user`, { headers: { apikey: key, authorization: `Bearer ${token}` } });
  if (!u.ok) return null;
  const user = await u.json();
  const p = await fetch(`${base}/rest/v1/profiles?id=eq.${user.id}&select=approved`, { headers: { apikey: key, authorization: `Bearer ${key}` } }).then((r) => r.json());
  return p?.[0]?.approved ? user : null;
}

function describeFailure(pi) {
  const e = pi.last_payment_error;
  if (!e) return pi.status === 'canceled' ? 'Cancelled' : '';
  const map = {
    incorrect_number: 'Incorrect card number',
    expired_card: 'Card expired',
    insufficient_funds: 'Insufficient funds',
    incorrect_cvc: 'Incorrect security code',
    card_declined: e.decline_code === 'fraudulent' ? 'Declined by bank (suspected fraud)' : 'Card declined',
  };
  return map[e.decline_code] || map[e.code] || e.message || 'Payment failed';
}

function summarisePayment(pi) {
  const card = pi.payment_method?.card;
  let status = 'processing';
  if (pi.status === 'succeeded') status = 'paid';
  else if (pi.status === 'requires_payment_method' || pi.status === 'requires_action') status = pi.last_payment_error ? 'failed' : 'unpaid';
  else if (pi.status === 'canceled') status = 'cancelled';
  const note = pi.last_payment_error?.message || '';
  // Stripe marks Radar-blocked attempts with a message about "blocked"
  if (status === 'failed' && /block/i.test(note)) status = 'blocked';
  return {
    id: pi.id,
    created: pi.created * 1000,
    amount: pi.amount / 100,
    currency: (pi.currency || 'aud').toUpperCase(),
    status,
    description: pi.description || 'Subscription payment',
    card: card ? { brand: card.brand, last4: card.last4 } : null,
    reason: status === 'paid' ? '' : describeFailure(pi),
  };
}

async function getStatus(customer) {
  const [subs, pis] = await Promise.all([
    stripe('/subscriptions', { params: { customer, status: 'all', limit: '5', 'expand[]': 'data.default_payment_method' } }),
    stripe('/payment_intents', { params: { customer, limit: '100', 'expand[]': 'data.payment_method' } }),
  ]);
  const live = subs.data.find((s) => ['active', 'past_due', 'unpaid', 'trialing', 'incomplete'].includes(s.status)) || subs.data[0] || null;
  let subscription = null;
  if (live) {
    const item = live.items?.data?.[0];
    const price = item?.price || {};
    const pm = live.default_payment_method?.card;
    subscription = {
      id: live.id,
      status: live.status,
      amount: (price.unit_amount || 0) / 100,
      currency: (price.currency || 'aud').toUpperCase(),
      interval: price.recurring?.interval || 'week',
      intervalCount: price.recurring?.interval_count || 1,
      currentPeriodEnd: ((live.current_period_end ?? item?.current_period_end) || 0) * 1000 || null,
      cancelAtPeriodEnd: !!live.cancel_at_period_end,
      canceledAt: live.canceled_at ? live.canceled_at * 1000 : null,
      card: pm ? { brand: pm.brand, last4: pm.last4, expMonth: pm.exp_month, expYear: pm.exp_year } : null,
    };
  }
  const payments = pis.data.map(summarisePayment).sort((a, b) => b.created - a.created);
  const lastPaid = payments.find((p) => p.status === 'paid') || null;
  const failedAfter = payments.filter((p) => ['failed', 'blocked'].includes(p.status) && (!lastPaid || p.created > lastPaid.created));
  const subBad = subscription && ['past_due', 'unpaid', 'incomplete'].includes(subscription.status);
  const failing = !!(subBad || (failedAfter.length && (!subscription || subscription.status !== 'canceled')));
  const failingSince = failedAfter.length ? Math.min(...failedAfter.map((p) => p.created)) : null;
  return { configured: true, subscription, payments, lastPaid, failing, failingSince, failedAttempts: failedAfter.length };
}

async function openPortal(customer, flow, returnUrl, subscriptionId) {
  const params = { customer, return_url: returnUrl };
  if (flow === 'update_card') params['flow_data[type]'] = 'payment_method_update';
  if (flow === 'cancel' && subscriptionId) { params['flow_data[type]'] = 'subscription_cancel'; params['flow_data[subscription_cancel][subscription]'] = subscriptionId; }
  if (flow === 'switch_plan' && subscriptionId) { params['flow_data[type]'] = 'subscription_update'; params['flow_data[subscription_update][subscription]'] = subscriptionId; }
  const s = await stripe('/billing_portal/sessions', { method: 'POST', params });
  return s.url;
}

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const user = await authorise(req);
  if (!user) return json({ error: 'Not signed in' }, 401);
  if (!process.env.STRIPE_SECRET_KEY) return json({ configured: false });
  const customer = process.env.STRIPE_CUSTOMER_ID || DEFAULT_CUSTOMER;
  const body = await req.json().catch(() => ({}));
  try {
    if (body.action === 'status') return json(await getStatus(customer));
    if (body.action === 'portal') {
      const status = ['cancel', 'switch_plan'].includes(body.flow) ? await getStatus(customer) : null;
      const url = await openPortal(customer, body.flow, String(body.returnUrl || 'https://dms-transport-workspace.netlify.app'), status?.subscription?.id);
      return json({ url });
    }
    return json({ error: 'Unknown action' }, 400);
  } catch (e) {
    return json({ configured: true, error: String(e.message || e).slice(0, 300) }, 502);
  }
};
