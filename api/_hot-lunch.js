// api/_hot-lunch.js  (underscore = helper, not a public route)
// Server-side checks for the school hot lunch pilot, so the access code,
// ordering window, weekly cutoffs and price can't be bypassed from the browser.
// Keep in sync with hot-lunch.html (week dates, MEAL_PRICE, discount, tax).

const ACCESS_CODE = 'press27';           // case-insensitive
// $1 test orders: same flow (payment, emails, dashboard) at a flat $1.00, marked TEST everywhere.
// The test code stops working after TEST_UNTIL.
const TEST_CODE = 'hatchtest';
const TEST_UNTIL = new Date('2027-01-03T23:59:59-08:00');
const TEST_CENTS = 100;
const MEAL_PRICE = 11.0;
const FULL_WEEK_DISC_RATE = 0.10;        // all 4 days in a week, per child
const SALES_TAX_RATE = 0.0975;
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
function validateHotLunch(payload, now = new Date()) {
  const code = String((payload && payload.code) || '').trim().toLowerCase();
  const isTest = code === TEST_CODE;
  if (isTest && now > TEST_UNTIL) {
    return { ok: false, status: 403, error: 'The test code has expired.' };
  }
  if (!payload || (code !== ACCESS_CODE && !isTest)) {
    return { ok: false, status: 403, error: 'Invalid access code.' };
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
      if (!isTest && now >= weekCutoff(Number(wiStr))) {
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
  if (isTest) return { ok: true, test: true, meals, subtotal: 1, discount: 0, tax: 0, total: 1, cents: TEST_CENTS };
  const net = r2(subtotal - discount);
  const tax = r2(net * SALES_TAX_RATE);
  const total = r2(net + tax);
  return { ok: true, meals, subtotal, discount, tax, total, cents: Math.round(total * 100) };
}

module.exports = { validateHotLunch, weekCutoff, WEEK_MONDAYS, TEST_UNTIL };
