// api/create-payment-intent.js
// ─────────────────────────────────────────────────────────────
// Vercel / Netlify Serverless Function — Hatch Kitchen Orders (Camp, Village & Thanksgiving)
// Creates a Stripe PaymentIntent on the server side (required by Stripe)
//
// ENV VARS required:
//   STRIPE_SECRET_KEY  → Your Stripe secret key (sk_live_... or sk_test_...)
// ─────────────────────────────────────────────────────────────

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = async function handler(req, res) {
  // ── CORS headers (allow your domain + localhost for dev) ──
  const allowedOrigins = [
    'https://www.thehatchkitchen.com',
    'https://thehatchkitchen.com',
    'https://hatch-the-village.netlify.app',
    'http://localhost:3000',
    'http://127.0.0.1:5500',
    'http://localhost:5500',
  ];
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const {
      amount,          // integer in cents, e.g. 3200 = $32.00
      currency = 'usd',
      metadata = {},
      hotLunch         // school hot lunch only: { code, children } (checked below)
    } = req.body;

    const isHotLunch = metadata.source === 'hatch-hot-lunch-orders' || metadata.order_type === 'school-hot-lunch';
    // School hot lunch: enforce access code, ordering window, cutoffs and price on the server
    if (isHotLunch) {
      const check = require('./_hot-lunch.js').validateHotLunch(hotLunch);
      if (!check.ok) return res.status(check.status).json({ error: check.error });
      if (amount !== check.cents) {
        console.error('[hot-lunch] price mismatch: client', amount, 'server', check.cents);
        return res.status(400).json({ error: 'Your order total changed. Please refresh the page and try again.' });
      }
      // Only the server decides whether this is a $1 test order
      if (check.test) metadata.hl_test = '1'; else delete metadata.hl_test;
    }

    // Validate amount
    if (!amount || typeof amount !== 'number' || amount < 50) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const isThanksgiving = metadata.source === 'hatch-thanksgiving-orders' || metadata.order_type === 'thanksgiving-preorder';
    if (isThanksgiving) {
      // Thanksgiving Pre-order Cutoff Deadline: Monday, Nov 23 at 5:00 PM PT (UTC-8)
      const THANKSGIVING_CUTOFF = new Date('2026-11-23T17:00:00-08:00');
      if (new Date() > THANKSGIVING_CUTOFF) {
        return res.status(403).json({ error: 'Thanksgiving pre-orders closed on Monday, November 23 at 5:00 PM PT.' });
      }
    }
    const isVillage = metadata.source === 'hatch-village-orders' || metadata.order_type === 'village-dinner';


    let description = `Hatch Kitchen — Camp Lunch Order (${metadata.customer_name || 'parent'})`;
    if (isThanksgiving) {
      description = `Hatch Kitchen — Thanksgiving Pre-Order (${metadata.order_id || metadata.customer_name || 'Holiday Feast'})`;
    } else if (isHotLunch) {
      description = `${metadata.hl_test === '1' ? '[TEST $1] ' : ''}Hatch Kitchen — School Hot Lunch (${metadata.customer_name || 'parent'})`;
    } else if (isVillage) {
      description = `Hatch Kitchen — Meals at the Village (${metadata.week || 'Weekly Dinner'})`;
    }

    // Card Element + confirmCardPayment needs payment_method_types: ['card']
    // (automatic_payment_methods is for Payment Element flows)
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ['card'],
      metadata: {
        source: metadata.source || 'hatch-camp-orders',
        ...flattenMetadata(metadata),
      },
      description,
    });

    // Return only the client secret (never the full intent)
    return res.status(200).json({ clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id });

  } catch (err) {
    console.error('[Stripe error]', err.message);
    return res.status(500).json({ error: err.message || 'Payment setup failed' });
  }
};

// Stripe metadata values must be strings (max 500 chars each)
function flattenMetadata(meta) {
  const out = {};
  Object.entries(meta || {}).forEach(([key, val]) => {
    if (val == null || key === 'source') return;
    const str = typeof val === 'string' ? val : String(val);
    out[key] = str.slice(0, 500);
  });
  return out;
}
