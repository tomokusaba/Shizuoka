// 共通ヘルパー: 多言語文字列、HTMLエスケープ、距離、会期前後3日の営業目安の計算
// このファイルは静的サイトの生成にだけ使います（配信物ではありません）。

/** 日本語・英語の文字列ペアを作る */
export const L = (ja, en) => ({ ja, en });

/** 言語に応じて文字列を選ぶ。文字列そのものが渡された場合はそのまま返す */
export const pick = (v, lang) => (v && typeof v === 'object' && 'ja' in v ? v[lang] ?? v.ja : v);

/** HTML エスケープ */
export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** 会場（ペガサート）と静岡駅の座標。いずれも OpenStreetMap による概略値 */
export const VENUE = { lat: 34.97495, lon: 138.38625 };
export const STATION = { lat: 34.97178, lon: 138.38925 };

/** 2点間の直線距離（km）。ハーサイン公式 */
export function haversineKm(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** 前日・当日・翌日の日付。曜日は 0=日 … 6=土。カンファレンスは 27日（土）の1日 */
export const DAYS = [
  { key: 'd26', iso: '2027-02-26', dow: 5, ja: '金', en: 'Fri', day: 26, role: { ja: '前日', en: 'Day before' } },
  { key: 'd27', iso: '2027-02-27', dow: 6, ja: '土', en: 'Sat', day: 27, role: { ja: '当日', en: 'Conference' } },
  { key: 'd28', iso: '2027-02-28', dow: 0, ja: '日', en: 'Sun', day: 28, role: { ja: '翌日', en: 'Day after' } },
];

/** 内閣府の「国民の祝日」2027年2月（2/11 建国記念の日、2/23 天皇誕生日）に基づく */
const HOLIDAYS = new Set(['2027-02-11', '2027-02-23']);

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const addDays = (iso, n) => new Date(toDate(iso).getTime() + n * 86400000).toISOString().slice(0, 10);
const isHoliday = (iso) => HOLIDAYS.has(iso);
const isLastWeekday = (iso) => {
  // 当月の最終平日かどうか（祝日は考慮しない簡易判定）。2027年2月は26日（金）
  const d = toDate(iso);
  let last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
  while ([0, 6].includes(last.getUTCDay())) last = new Date(last.getTime() - 86400000);
  return last.toISOString().slice(0, 10) === iso;
};
const nthWeekdayOfMonth = (iso) => Math.ceil(toDate(iso).getUTCDate() / 7);
const isLastOfItsWeekday = (iso) => toDate(addDays(iso, 7)).getUTCMonth() !== toDate(iso).getUTCMonth();

/**
 * 公表されている定休日ルールから、2/26〜2/28 の営業目安を返す。
 * 'o' = 定休日に当たらない / 'x' = 定休日・休館日に当たる / 'q' = 不定休など要確認
 * sched の例: { closed:[2], afterHoliday:true, lastWeekday:true, nth:{dow:2,n:[2,4]}, lastDow:[1],
 *              dates:['2027-02-27'], weekendHolidayOnly:true, maybeDow:[0], maybe:true, unknown:true }
 * closed の曜日が祝日なら開く施設は closedUnlessHoliday:true を併記する（2/26〜28 は祝日ではない）。
 */
export function openStatus(sched) {
  const out = {};
  for (const d of DAYS) {
    if (!sched || sched.unknown) { out[d.key] = 'q'; continue; }
    let status = 'o';
    if (sched.closed?.includes(d.dow) && !(sched.closedUnlessHoliday && isHoliday(d.iso))) status = 'x';
    if (sched.afterHoliday && isHoliday(addDays(d.iso, -1))) status = 'x';
    if (sched.lastWeekday && isLastWeekday(d.iso)) status = 'x';
    if (sched.nth && d.dow === sched.nth.dow && sched.nth.n.includes(nthWeekdayOfMonth(d.iso))) status = 'x';
    if (sched.lastDow?.includes(d.dow) && isLastOfItsWeekday(d.iso)) status = 'x';
    if (sched.dates?.includes(d.iso)) status = 'x';
    if (sched.weekendHolidayOnly && !([0, 6].includes(d.dow) || isHoliday(d.iso))) status = 'x';
    if (sched.maybeDow?.includes(d.dow) && status === 'o') status = 'q';
    if (sched.maybe && status === 'o') status = 'q';
    out[d.key] = status;
  }
  return out;
}

/** 距離表示（会場から直線） */
export const kmLabel = (km, lang) =>
  lang === 'ja' ? `会場から直線で約${km.toFixed(1)} km` : `${km.toFixed(1)} km from the venue (straight line)`;
