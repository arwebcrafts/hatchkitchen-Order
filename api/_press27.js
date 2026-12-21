// api/_press27.js  (underscore = helper, not a public route)
// Server-side checks for the Press27 hot lunch pilot, so the access code,
// ordering window, weekly cutoffs and price can't be bypassed from the browser.
// Keep in sync with press27-orders.html (week dates, MEAL_PRICE, discount, tax).

const ACCESS_CODE = 'press27';           // case-insensitive
const MEAL_PRICE = 11.0;
const FULL_WEEK_DISC_RATE = 0.10;        // all 4 days in a week, per child
const SALES_TAX_RATE = 0.0975;
const OPEN_AT = new Date('2026-12-27T08:00:00-08:00');
const WEEK_MONDAYS = ['2027-01-04', '2027-01-11', '2027-01-18', '2027-01-25'];
const DAYS_PER_WEEK = 4;                 // Mon-Thu
const OPTIONS_PER_DAY = 3;

// Week 1 closes Dec 31 12:00 am PT; other weeks close the Thursday before at 5:00 pm PT.
// (January is all PST, UTC-8.)
function weekCutoff(wi) {
  if (wi === 0) return new Date('2026-12-31T00:00:00-08:00');
  const [y, m, d] = WEEK_MONDAYS[wi].split('-').map(Number);
  const thu = new Date(Date.UTC(y, m - 1, d - 4));
  const iso = thu.getUTCFullYear() + '-' + String(thu.getUTCMonth() + 1).padStart(2, '0') + '-' + String(thu.getUTCDate()).padStart(2, '0');
  return new Date(iso + 'T17:00:00-08:00');
}

const r2 = (n) => Math.round(n * 100) / 100;
const isIdx = (s, max) => /^\d+$/.test(s) && Number(s) < max;

// payload: { code, children: [ { '0': {'0':2,'1':0,...}, '1': {...} } ] }  (week -> day -> option)
function validatePress27(payload, now = new Date()) {
  if (!payload || String(payload.code || '').trim().toLowerCase() !== ACCESS_CODE) {
    return { ok: false, status: 403, error: 'Invalid access code.' };
  }
  if (now < OPEN_AT && process.env.PRESS27_TEST_OPEN !== '1') {
    return { ok: false, status: 403, error: 'Press27 ordering opens December 27 at 8:00 AM PT.' };
  }
  if (!Array.isArray(payload.children) || !payload.children.length || payload.children.length > 12) {
    return { ok: false, status: 400, error: 'No meals selected.' };
  }
  let subtotal = 0, discount = 0, meals = 0;
  for (const child of payload.children) {
    for (const [wiStr, days] of Object.entries(child || {})) {
      if (!isIdx(wiStr, WEEK_MONDAYS.length) || !days || typeof days !== 'object') {
        return { ok: false, status: 400, error: 'Invalid selection.' };
      }
      const entries = Object.entries(days);
      if (!entries.length) continue;
      if (now >= weekCutoff(Number(wiStr))) {
        return { ok: false, status: 403, error: `Ordering for the week of ${WEEK_MONDAYS[wiStr]} has closed.` };
      }
      for (const [di, oi] of entries) {
        if (!isIdx(di, DAYS_PER_WEEK) || !Number.isInteger(oi) || oi < 0 || oi >= OPTIONS_PER_DAY) {
          return { ok: false, status: 400, error: 'Invalid meal selection.' };
        }
      }
      const amt = r2(entries.length * MEAL_PRICE);
      const disc = entries.length === DAYS_PER_WEEK ? r2(amt * FULL_WEEK_DISC_RATE) : 0;
      subtotal = r2(subtotal + amt);
      discount = r2(discount + disc);
      meals += entries.length;
    }
  }
  if (!meals) return { ok: false, status: 400, error: 'No meals selected.' };
  const net = r2(subtotal - discount);
  const tax = r2(net * SALES_TAX_RATE);
  const total = r2(net + tax);
  return { ok: true, meals, subtotal, discount, tax, total, cents: Math.round(total * 100) };
}

module.exports = { validatePress27, weekCutoff, OPEN_AT, WEEK_MONDAYS };
