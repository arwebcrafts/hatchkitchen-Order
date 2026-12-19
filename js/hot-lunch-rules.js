/* ============================================================
   HATCH KITCHEN — School Hot Lunch: shared rules + menu
   Used by the browser (hot-lunch.html) AND the server
   (api/create-payment-intent.js) so prices / deadlines are
   enforced in both places. Edit settings here only.
   ============================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HotLunch = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  var TZ = 'America/Los_Angeles';

  var CONFIG = {
    ACCESS_CODE: 'Press27',          // case-insensitive
    PRICE: 11,                       // dollars per meal
    FULL_WEEK_DISCOUNT_PCT: 10,      // all 4 meals in a week, per child
    OPEN_DAY_OF_PREVIOUS_MONTH: 14,  // month opens on the 14th of the prior month (e.g. Dec 14 -> January)
    CUTOFF_HOUR: 21,                 // 9 pm Pacific
    CUTOFF_WEEKDAY: 3,               // Wednesday (0=Sun)
    // Weeks (Monday date, YYYY-MM-DD) with NO lunch, e.g. school breaks. Add as needed.
    CLOSED_WEEKS: [],
    // The four meals served each week. Edit names/descriptions/images once the final menu is in.
    // day: 1=Mon ... 4=Thu
    MEALS: [
      { day: 1, name: 'Meal 1 (name TBD)', desc: 'Description coming from final menu.', img: '' },
      { day: 2, name: 'Meal 2 (name TBD)', desc: 'Description coming from final menu.', img: '' },
      { day: 3, name: 'Meal 3 (name TBD)', desc: 'Description coming from final menu.', img: '' },
      { day: 4, name: 'Meal 4 (name TBD)', desc: 'Description coming from final menu.', img: '' }
    ],
    // Optional per-week overrides if the menu rotates: { '2027-01-04': [ {day:1,name:..}, ... ] }
    MENU_BY_WEEK: {}
  };

  var ROOMS = ['Anavim 103', 'Tutim 101', 'Tzabim 106', 'Devorim 105', 'Tziporim 104',
    'Mad\u2019anim 107', 'Nitzanim 109', 'Kochvim 108', 'Prachim 110', 'N/A'];

  var CLASSES = ['Kindergarten Frogs', 'Kindergarten Ducks', '1st Grade 1A', '1st Grade 1B',
    '2nd Grade 2A', '2nd Grade 2B', '3rd Grade 3A', '3rd Grade 3B', '4th Grade 4A', '4th Grade 4B',
    '5th Grade 5A', '5th Grade 5B', '6th', '7th', '8th', 'N/A'];

  var DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }       // m is 1-12

  // Calendar math on 'YYYY-MM-DD' strings via UTC (no timezone drift)
  function parse(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function toStr(dt) { return fmt(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()); }
  function addDays(s, n) { var dt = parse(s); dt.setUTCDate(dt.getUTCDate() + n); return toStr(dt); }

  // Pacific wall-clock time -> real instant (handles DST)
  function ptInstant(dateStr, hour, minute) {
    var p = dateStr.split('-');
    var guess = Date.UTC(+p[0], +p[1] - 1, +p[2], hour, minute || 0);
    for (var i = 0; i < 2; i++) {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric'
      }).formatToParts(new Date(guess));
      var g = {}; parts.forEach(function (x) { g[x.type] = +x.value; });
      var shown = Date.UTC(g.year, g.month - 1, g.day, g.hour, g.minute);
      var want = Date.UTC(+p[0], +p[1] - 1, +p[2], hour, minute || 0);
      guess += want - shown;
    }
    return new Date(guess);
  }

  function ptToday(now) {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(now || new Date());
    var g = {}; parts.forEach(function (x) { g[x.type] = +x.value; });
    return fmt(g.year, g.month, g.day);
  }

  // Month 'YYYY-MM' opens on the 14th (configurable) of the previous month at 12:00 am PT
  function monthOpensAt(ym) {
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    var py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1;
    return ptInstant(fmt(py, pm, CONFIG.OPEN_DAY_OF_PREVIOUS_MONTH), 0, 0);
  }

  // Orders for a week (Monday date) close the Wednesday before, 9 pm PT
  function weekCutoff(mondayStr) {
    var wed = addDays(mondayStr, CONFIG.CUTOFF_WEEKDAY - 1 - 7); // Wednesday of prior week
    return ptInstant(wed, CONFIG.CUTOFF_HOUR, 0);
  }

  function mealsForWeek(mondayStr) {
    return CONFIG.MENU_BY_WEEK[mondayStr] || CONFIG.MEALS;
  }

  // All Mondays that fall in month 'YYYY-MM'
  function weeksInMonth(ym) {
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7), out = [];
    var d = parse(fmt(y, m, 1));
    while (d.getUTCMonth() === m - 1) {
      if (d.getUTCDay() === 1) {
        var s = toStr(d);
        if (CONFIG.CLOSED_WEEKS.indexOf(s) === -1) out.push(s);
      }
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return out;
  }

  function weekInfo(mondayStr, now) {
    now = now || new Date();
    var cutoff = weekCutoff(mondayStr);
    var meals = mealsForWeek(mondayStr).map(function (m) {
      return { day: m.day, name: m.name, desc: m.desc, img: m.img, date: addDays(mondayStr, m.day - 1) };
    });
    return { monday: mondayStr, cutoff: cutoff, closed: now >= cutoff, meals: meals };
  }

  // Months currently visible to customers: opened, and still has >=1 open week
  function availableMonths(now) {
    now = now || new Date();
    var today = ptToday(now), y = +today.slice(0, 4), m = +today.slice(5, 7), out = [];
    for (var i = 0; i < 4; i++) {
      var mm = m + i, yy = y;
      while (mm > 12) { mm -= 12; yy++; }
      var ym = yy + '-' + pad(mm);
      if (now < monthOpensAt(ym)) continue;
      var weeks = weeksInMonth(ym).map(function (w) { return weekInfo(w, now); });
      if (!weeks.some(function (w) { return !w.closed; })) continue;
      out.push({ ym: ym, label: MONTH_NAMES[mm - 1] + ' ' + yy, weeks: weeks });
    }
    return out;
  }

  // Pricing. selections: [{ name, weeks: { 'YYYY-MM-DD': [1,2,3,4] } }]
  function priceOrder(selections) {
    var lines = [], subtotal = 0, discount = 0, meals = 0;
    (selections || []).forEach(function (child) {
      Object.keys(child.weeks || {}).sort().forEach(function (mon) {
        var n = (child.weeks[mon] || []).length;
        if (!n) return;
        var base = n * CONFIG.PRICE;
        var disc = n === 4 ? Math.round(base * CONFIG.FULL_WEEK_DISCOUNT_PCT) / 100 : 0;
        lines.push({ child: child.name, monday: mon, meals: n, base: base, discount: disc, amount: base - disc });
        subtotal += base; discount += disc; meals += n;
      });
    });
    var total = Math.round((subtotal - discount) * 100) / 100;
    return { lines: lines, subtotal: subtotal, discount: Math.round(discount * 100) / 100, total: total, meals: meals };
  }

  // Server-side check of a submitted order. Returns { ok, error, pricing }.
  function validateOrder(selections, now) {
    now = now || new Date();
    if (!Array.isArray(selections) || !selections.length) return { ok: false, error: 'No meals selected.' };
    var openMondays = {};
    availableMonths(now).forEach(function (mo) {
      mo.weeks.forEach(function (w) { if (!w.closed) openMondays[w.monday] = true; });
    });
    for (var i = 0; i < selections.length; i++) {
      var weeks = selections[i].weeks || {};
      var keys = Object.keys(weeks);
      for (var k = 0; k < keys.length; k++) {
        if (!weeks[keys[k]].length) continue;
        if (!openMondays[keys[k]]) return { ok: false, error: 'Ordering is closed for the week of ' + keys[k] + '.' };
        var valid = mealsForWeek(keys[k]).map(function (m) { return m.day; });
        var bad = weeks[keys[k]].some(function (d) { return valid.indexOf(d) === -1; });
        if (bad) return { ok: false, error: 'Invalid meal selection.' };
        if (new Set(weeks[keys[k]]).size !== weeks[keys[k]].length) return { ok: false, error: 'Duplicate meal selection.' };
      }
    }
    var pricing = priceOrder(selections);
    if (!pricing.meals) return { ok: false, error: 'No meals selected.' };
    return { ok: true, pricing: pricing };
  }

  function checkCode(input) {
    return String(input || '').trim().toLowerCase() === CONFIG.ACCESS_CODE.toLowerCase();
  }

  return {
    CONFIG: CONFIG, ROOMS: ROOMS, CLASSES: CLASSES, DAY_NAMES: DAY_NAMES, MONTH_NAMES: MONTH_NAMES,
    addDays: addDays, parse: parse, ptInstant: ptInstant, ptToday: ptToday,
    monthOpensAt: monthOpensAt, weekCutoff: weekCutoff, weeksInMonth: weeksInMonth,
    availableMonths: availableMonths, priceOrder: priceOrder, validateOrder: validateOrder, checkCode: checkCode
  };
});
