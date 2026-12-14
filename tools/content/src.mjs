// 出典リンクの定数と短縮ヘルパー
import { L } from '../lib.mjs';

export const RETRIEVED = '2026-12-14';
export const RETRIEVED_LABEL = L('2026年12月14日', '14 December 2026');

export const URL = {
  pycon: 'https://shizuoka.pycon.jp',
  city: 'https://www.city.shizuoka.lg.jp',
  pref: 'https://www.pref.shizuoka.jp',
};

/** 出典リンク [表示名(ja/en), URL] */
export const S = (ja, en, url) => [L(ja, en), url];

export const PYCON = (path = '/2027', ja = 'PyCon mini Shizuoka 2027 公式', en = 'PyCon mini Shizuoka 2027 (official)') => S(ja, en, `${URL.pycon}${path}`);
export const CITY = (path, ja = '静岡市公式サイト', en = 'Shizuoka City') => S(ja, en, `${URL.city}${path}`);
export const PREF = (path, ja = '静岡県公式サイト', en = 'Shizuoka Prefecture') => S(ja, en, `${URL.pref}${path}`);
/** 食べログ（利用者投稿を含む二次情報）。店のページへのリンク */
export const TB = (id, area = 'A2201/A220101') => S('食べログ', 'Tabelog', `https://tabelog.com/shizuoka/${area}/${id}/`);
/** 地図の略図の元データ */
export const OSM = S('OpenStreetMap（© OpenStreetMap contributors）', 'OpenStreetMap (© OpenStreetMap contributors)', 'https://www.openstreetmap.org/copyright');
