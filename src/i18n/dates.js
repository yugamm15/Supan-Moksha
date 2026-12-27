/** Gujarati dates, times and numerals, generated from the ISO dates in weddingData.js. */

const WEEKDAYS = ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર'];
const MONTHS = ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'];

/** 26 → ૨૬ */
export const guDigits = (value) => String(value).replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);

// Read the date and time as written (IST), never converted to the guest's own timezone
function parts(iso) {
  const [, y, m, d, hh, mm] = iso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  return { y: +y, m: +m, d: +d, hh: +hh, mm };
}

/** ૨૬ જાન્યુઆરી ૨૦૨૭ */
export function guDate(iso) {
  const { y, m, d } = parts(iso);
  return `${guDigits(d)} ${MONTHS[m - 1]} ${guDigits(y)}`;
}

export const guMonth = (iso) => MONTHS[parts(iso).m - 1];

export function guWeekday(iso) {
  const { y, m, d } = parts(iso);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** બપોરે ૧૨:૩૯ */
export function guTime(iso) {
  const { hh, mm } = parts(iso);
  const period = hh < 12 ? 'સવારે' : hh < 16 ? 'બપોરે' : hh < 20 ? 'સાંજે' : 'રાત્રે';
  return `${period} ${guDigits(hh % 12 || 12)}:${guDigits(mm)}`;
}
