// 静的サイトの生成。node tools/build.mjs で、リポジトリ直下に日本語（/）と英語（/en/）の HTML を書き出す。
// 外部の通信・依存パッケージはなく、Node.js 標準だけで動く。
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { L, pick, esc, VENUE, DAYS, openStatus, haversineKm } from './lib.mjs';
import { sprite, figMap, MAP, MAP_PARTS, figOden, figSection, figSunpu, figRunner } from './figures.mjs';
import { RETRIEVED, RETRIEVED_LABEL, TB } from './content/src.mjs';
import { home } from './content/home.mjs';
import { eat } from './content/eat.mjs';
import { see } from './content/see.mjs';
import { history } from './content/history.mjs';
import { culture } from './content/culture.mjs';
import { plan } from './content/plan.mjs';
import { access } from './content/access.mjs';
import { about } from './content/about.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** サイトのシート（ページ）。nav がシート索引の表示名 */
const PAGES = [
  { key: 'home', dir: '', nav: L('静岡', 'Shizuoka'), data: home },
  { key: 'eat', dir: 'eat', nav: L('食べる', 'Eat'), data: eat, kind: 'entries' },
  { key: 'see', dir: 'see', nav: L('観る', 'See'), data: see, kind: 'entries' },
  { key: 'history', dir: 'history', nav: L('歴史', 'History'), data: history, kind: 'entries' },
  { key: 'culture', dir: 'culture', nav: L('文化', 'Culture'), data: culture, kind: 'entries' },
  { key: 'plan', dir: 'plan', nav: L('プラン', 'Plan'), data: plan, kind: 'sections' },
  { key: 'access', dir: 'access', nav: L('行き方', 'Access'), data: access, kind: 'sections' },
  { key: 'about', dir: 'about', nav: L('出典', 'Sources'), data: about, kind: 'sections' },
];

const REACH = {
  walk: L('徒歩10分圏', 'Within a 10-minute walk'),
  town: L('徒歩10〜20分', 'A 10–20 minute walk'),
  bus: L('電車・バスで30分圏', 'Within 30 minutes by train or bus'),
  far: L('遠方（片道30分以上）', 'Further (30 minutes or more each way)'),
};
const STATUS = {
  o: L('定休日に当たらない見込み', 'no closing rule applies'),
  q: L('要確認', 'check'),
  x: L('休みの見込み', 'expected to be closed'),
};
const SYMBOL = { o: '○', q: '△', x: '' };

const FIGS = {
  eat: { draw: (lang, c) => figOden(lang, c) },
  see: { draw: (lang, c) => figSection(lang, c) },
  history: { draw: (lang, c) => figSunpu(lang, c) },
  culture: { draw: (lang, c) => figRunner(lang, c) },
};

const DESIGN_CONTRACT = `<!--
DESIGN CONTRACT: 特許図面シート (patent drawing sheet)
Thesis: Shizuoka drawn as a patent drawing. Numbered parts are tied to the text by leader lines. No card grid.
World: India ink on cool white bond inside one ruled frame. Hatching is the only fill. Carmine ink marks only the part under examination (the venue, hover/focus, :target). Mincho labels, Gothic prose, a numbered parts index.
First viewport: title block at left, Fig.1 map at right, index below.
Floor: no eyebrow above headings, no gradient text, no side-stripe borders, contrast 4.5:1 or more, 65-75ch measure, visible focus, one authored motion (leader draw-in, only under prefers-reduced-motion: no-preference).
-->`;

const seen = new Set();
const seenIds = (page, id) => {
  const k = `${page}#${id}`;
  if (seen.has(k)) throw new Error(`重複したid: ${k}`);
  seen.add(k);
};

/** 描画の文脈（言語・ページ・相対パス）を作る */
function makeCtx(lang, page, abs = false) {
  const depth = (lang === 'en' ? 1 : 0) + (page.dir ? 1 : 0);
  const prefix = abs ? '/' : '../'.repeat(depth);
  return {
    lang,
    page,
    prefix,
    t: (v) => esc(pick(v, lang)),
    /** サイト内リンク（言語のルートからの相対）または外部URL */
    href(path) {
      if (/^https?:/.test(path) || path.startsWith('#')) return path;
      const full = `${lang === 'en' ? 'en/' : ''}${path}`;
      return `${prefix}${full}` || './';
    },
    asset: (p) => `${prefix}${p}`,
  };
}

const cell = (ctx, v) => (typeof v === 'string' ? esc(v) : ctx.t(v));

/** 出典リンクの並び。同じ表示名が続くときは番号をつける */
function srcLine(ctx, srcs, label = L('出典', 'Source')) {
  if (!srcs?.length) return '';
  const total = {};
  srcs.forEach(([n]) => { const k = pick(n, ctx.lang); total[k] = (total[k] || 0) + 1; });
  const idx = {};
  const links = srcs
    .map(([n, url]) => {
      const k = pick(n, ctx.lang);
      let text = esc(k);
      if (total[k] > 1) { idx[k] = (idx[k] || 0) + 1; text += ` ${idx[k]}`; }
      return `<a class="ext" href="${esc(url)}" rel="noreferrer">${text}</a>`;
    })
    .join('');
  return `<p class="srcline"><span>${ctx.t(label)}</span>${links}</p>`;
}

function dayChips(ctx, sched) {
  if (sched === undefined || sched === null) return { attrs: '', html: '' };
  const st = openStatus(sched);
  const attrs = Object.entries(st).map(([k, v]) => ` data-${k}="${v}"`).join('');
  const label = L('2月26日〜28日の営業の目安', 'Opening hint for 26–28 February');
  const chips = DAYS
    .map((d) => {
      const s = st[d.key];
      const aria = ctx.lang === 'ja' ? `2月${d.day}日（${d.ja}）: ${pick(STATUS[s], 'ja')}` : `${d.day} February (${d.en}): ${pick(STATUS[s], 'en')}`;
      return `<span class="day ${s}" role="img" aria-label="${esc(aria)}"><span class="dn">${d.day} ${ctx.lang === 'ja' ? d.ja : d.en}</span><span class="ds">${SYMBOL[s]}</span></span>`;
    })
    .join('');
  return { attrs, html: `<div class="days" role="group" aria-label="${ctx.t(label)}">${chips}</div>` };
}

/** 食べログの1行（点数・件数・予算の帯） */
function tbRow(ctx, tb) {
  const yen = (v) => (v ? `¥${v}` : '—');
  const budget = tb.lunch || tb.dinner
    ? (ctx.lang === 'ja'
      ? `／予算（口コミ集計）昼 ${yen(tb.lunch)}、夜 ${yen(tb.dinner)}`
      : ` / budget (aggregated from reviews) lunch ${yen(tb.lunch)}, dinner ${yen(tb.dinner)}`)
    : (ctx.lang === 'ja' ? '／予算の掲載なし' : ' / no budget listed');
  return ctx.lang === 'ja'
    ? `${esc(tb.score)}（口コミ${tb.n}件）${esc(budget)}`
    : `${esc(tb.score)} (${tb.n} reviews)${esc(budget)}`;
}

function renderEntry(ctx, e, num) {
  seenIds(ctx.page.key, e.id);
  const { t, lang } = ctx;
  const { attrs, html: days } = dayChips(ctx, e.sched);
  const rows = [];
  if (e.reach) {
    let txt = pick(REACH[e.reach], lang);
    if (e.ll) {
      const km = haversineKm({ lat: e.ll[0], lon: e.ll[1] }, VENUE);
      if (km >= 0.05) txt += lang === 'ja' ? `（会場から直線で約${km.toFixed(1)} km）` : ` (${km.toFixed(1)} km from the venue in a straight line)`;
    }
    rows.push([lang === 'ja' ? '距離感' : 'Distance', esc(txt)]);
  }
  for (const [k, v] of e.facts || []) rows.push([pick(k, lang), t(v)]);
  if (e.first) rows.push([lang === 'ja' ? '初めてなら' : 'For a first visit', t(e.first)]);
  if (e.tb) rows.push([lang === 'ja' ? '食べログ' : 'Tabelog', tbRow(ctx, e.tb)]);
  if (e.voice) rows.push([lang === 'ja' ? '口コミの傾向' : 'Review tendencies', `${t(e.voice)}<span class="voice-note">${lang === 'ja' ? '（食べログの口コミの要約）' : ' (summary of Tabelog reviews)'}</span>`]);
  const facts = rows.length ? `<dl class="facts">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>` : '';
  const srcs = [...(e.tb ? [[L('食べログ', 'Tabelog'), TB(e.tb.id)[1]]] : []), ...(e.src || [])];
  const conf = e.conf === 'ok' ? `<span class="conf ok">${lang === 'ja' ? '確認済み' : 'Verified'}</span>` : `<span class="conf check">${lang === 'ja' ? '要確認' : 'Check'}</span>`;
  const pickTag = e.pick ? `<span class="pick">${lang === 'ja' ? '筆者の選' : 'Author\'s pick'}</span>` : '';
  return `<li id="${esc(e.id)}" class="entry" data-reach="${e.reach || ''}"${attrs}>
  <span class="rn" aria-hidden="true">${num}</span>
  <div class="body">
    <h3>${t(e.name)}<span class="kana">${esc(e.kana || '')}</span> ${pickTag}${conf}</h3>
    <p>${t(e.body)}</p>
    ${facts}
    ${srcLine(ctx, srcs)}
    ${renderPhotos(ctx, e.images)}
  </div>
  ${days}
</li>`;
}

function renderNote(ctx, n) {
  const items = (n.items || []).map((i) => `<li>${ctx.t(i)}</li>`).join('');
  return `<aside class="note"><h3>${ctx.t(n.title)}</h3>${items ? `<ul>${items}</ul>` : ''}${srcLine(ctx, n.src)}</aside>`;
}

function renderFilters(ctx, data) {
  const { lang } = ctx;
  const reaches = [...new Set(data.groups.flatMap((g) => g.items.map((i) => i.reach)).filter(Boolean))];
  const total = data.groups.reduce((n, g) => n + g.items.length, 0);
  const dayBtn = DAYS
    .map((d) => `<button class="btn" type="button" data-filter="day" data-value="${d.key}" aria-pressed="false">${lang === 'ja' ? `${d.ja} 2/${d.day}` : `${d.en} ${d.day}`}</button>`)
    .join('');
  const reachBtn = ['walk', 'town', 'bus', 'far']
    .filter((r) => reaches.includes(r))
    .map((r) => `<button class="btn" type="button" data-filter="reach" data-value="${r}" aria-pressed="false">${esc(pick(REACH[r], lang).replace(/（.*$/, '').replace(/ \(.*$/, ''))}</button>`)
    .join('');
  const tpl = lang === 'ja' ? '{n}件を表示（全{total}件）' : 'Showing {n} of {total}';
  return `<div class="filters" data-target="#groups" role="group" aria-label="${lang === 'ja' ? '絞り込み' : 'Filters'}">
  <div class="fg"><span class="fl">${lang === 'ja' ? 'この日が休みのものを隠す' : 'Hide places closed on'}</span>${dayBtn}</div>
  <div class="fg"><span class="fl">${lang === 'ja' ? '会場からの距離感' : 'Distance'}</span>${reachBtn}</div>
  <p class="count" role="status" data-tpl="${esc(tpl)}">${tpl.replace('{n}', total).replace('{total}', total)}</p>
</div>
<ul class="days-legend" aria-label="${lang === 'ja' ? '印の意味' : 'Key to marks'}">
  <li><b>○</b>${lang === 'ja' ? '定休日などに当たらない見込み' : 'no closing rule applies'}</li>
  <li><b>△</b>${lang === 'ja' ? '要確認' : 'check'}</li>
  <li><b>×</b>${lang === 'ja' ? '休みの見込み' : 'expected closed'}</li>
</ul>
<p class="small muted measure">${lang === 'ja' ? '○△×は、公表されている定休日のルールから2027年2月26日（金）・27日（土・当日）・28日（日）を計算した目安で、実際の営業カレンダーではない。26日は2月の最終平日に当たる。距離感は、会場からの距離にもとづく筆者の分類。' : 'The marks come from published closing rules applied to Fri 26, Sat 27 (conference day), and Sun 28 February 2027; they are not an actual calendar. The 26th is the last weekday of February. Distance classes are the author\'s grouping by distance from the venue.'}</p>`;
}

function renderFigure(ctx, data) {
  const f = FIGS[ctx.page.key];
  if (!data.fig || !f) return '';
  const copy = Object.fromEntries(Object.entries(data.fig.copy || {}).map(([k, v]) => [k, pick(v, ctx.lang)]));
  const svg = f.draw(ctx.lang, copy);
  const legend = (data.fig.legend || [])
    .map(([n, name]) => `<li data-ref="${n}"><div class="row"><span class="rn">${n}</span><span class="tx"><span class="nm">${ctx.t(name)}</span></span></div></li>`)
    .join('');
  return `<div class="fig-wrap" data-linkgroup><figure>
  <p class="fig-label">Fig.${data.fig.no}</p>
  ${svg}
  <figcaption>${ctx.t(data.fig.caption)}</figcaption>
  <ol class="legend fig-legend">${legend}</ol>
</figure></div>`;
}

function renderTimeline(ctx, tl) {
  const rows = tl.rows
    .map((r) => `<li><span class="yr">${ctx.t(r.y)}</span><div class="ev">${ctx.t(r.t)}${r.src?.length ? `<small>${srcInline(ctx, r.src)}</small>` : ''}</div></li>`)
    .join('');
  return `<section id="timeline"><h2>${ctx.t(tl.title)}</h2><p class="group-lead">${ctx.t(tl.lead)}</p><ol class="timeline">${rows}</ol></section>`;
}

function srcInline(ctx, srcs) {
  return srcs.map(([n, url]) => `<a class="ext" href="${esc(url)}" rel="noreferrer">${ctx.t(n)}</a>`).join(' ');
}

function renderPhotos(ctx, images) {
  if (!images?.length) return '';
  return `<div class="photo-grid">${images.map((image) => `<figure class="photo"><img src="${esc(ctx.asset(image.src))}" alt="${ctx.t(image.alt)}" loading="lazy" decoding="async" width="${image.width}" height="${image.height}"><figcaption>${ctx.t(image.caption)}</figcaption></figure>`).join('')}</div>`;
}

/** 項目（部品）の並ぶシート */
function renderEntriesPage(ctx, data) {
  let n = 10;
  const groups = data.groups
    .map((g) => {
      const items = g.items.map((e) => { const html = renderEntry(ctx, e, n); n += 2; return html; }).join('\n');
      return `<section data-group id="${esc(g.id)}"><h2>${ctx.t(g.title)}</h2>${g.lead ? `<p class="group-lead">${ctx.t(g.lead)}</p>` : ''}${renderPhotos(ctx, g.images)}<ol class="entries">${items}</ol></section>`;
    })
    .join('\n');
  const notes = (data.notes || []).map((x) => renderNote(ctx, x)).join('\n');
  return `<div class="pagehead">
  <div><h1>${ctx.t(data.h1)}</h1><p class="lead">${ctx.t(data.lead)}</p>${data.pickNote ? `<p class="small muted measure">${ctx.t(data.pickNote)}</p>` : ''}</div>
  ${renderFigure(ctx, data)}
</div>
${notes}
${data.timeline ? renderTimeline(ctx, data.timeline) : ''}
${data.filters ? renderFilters(ctx, data) : ''}
<div class="groups" id="groups">${groups}</div>`;
}

/** 汎用ブロック */
function renderBlock(ctx, b, all) {
  const type = b.type || (b.items ? 'note' : '');
  const { t, lang } = ctx;
  switch (type) {
    case 'p': return [].concat(b.t).map((x) => `<p class="measure">${t(x)}</p>`).join('');
    case 'note': return renderNote(ctx, b);
    case 'contacts': {
      const rows = b.rows.map((r) => `<li><span class="k">${t(r.k)}</span><span class="v">${t(r.v)}</span></li>`).join('');
      return `${b.title ? `<h3>${t(b.title)}</h3>` : ''}<ul class="contacts">${rows}</ul>${srcLine(ctx, b.src)}`;
    }
    case 'table': {
      const head = b.head.map((h) => `<th scope="col">${t(h)}</th>`).join('');
      const body = b.rows.map((r) => `<tr><th scope="row">${cell(ctx, r[0])}</th>${r.slice(1).map((c) => `<td>${cell(ctx, c)}</td>`).join('')}</tr>`).join('');
      return `<div class="tbl-wrap${b.text ? ' wide' : ''}"><table class="spec${b.text ? ' text' : ''}"><caption>${t(b.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>${b.note ? `<p class="small muted measure">${t(b.note)}</p>` : ''}${srcLine(ctx, b.src)}`;
    }
    case 'flow': {
      const steps = b.steps
        .map((s, i) => `<li data-step="${lang === 'ja' ? '手順' : 'Step '}${i + 1}" class="${[s.end ? 'end' : '', s.subject ? 'subject' : ''].join(' ').trim()}"><span class="t">${t(s.t)}</span><span class="s">${t(s.s)}</span>${i < b.steps.length - 1 ? '<i></i>' : ''}</li>`)
        .join('');
      return `<figure class="flow-fig"><p class="fig-label">Fig.${b.no}</p><ol class="flow">${steps}</ol></figure>`;
    }
    case 'timing': {
      const cols = b.cols.map((c) => `<div${c.holi ? ' class="holi"' : ''}><span class="h">${t(c.h)}</span><span class="w">${t(c.w)}</span><span class="what">${t(c.what)}</span></div>`).join('');
      return `<div class="timing">${cols}</div>`;
    }
    case 'plan': {
      const steps = b.steps
        .map((s) => {
          const text = s.href ? `<a href="${esc(ctx.href(s.href))}">${t(s.t)}</a>` : t(s.t);
          return `<li><span class="tm">${esc(s.tm)}</span><div>${text}${s.guess ? `<span class="guess">${lang === 'ja' ? '推測' : 'guess'}</span>` : ''}</div></li>`;
        })
        .join('');
      return `<section class="plan" id="${esc(b.id)}"><h3>${t(b.title)}<span class="dur">${t(b.dur)}</span></h3><ol>${steps}</ol>${b.note ? `<p class="pn">${t(b.note)}</p>` : ''}${b.src ? `<div class="pn">${srcLine(ctx, b.src)}</div>` : ''}</section>`;
    }
    case 'split': {
      const side = (blocks) => `<div>${blocks.map((x) => renderBlock(ctx, x, all)).join('\n')}</div>`;
      return `<div class="split${b.wide ? ' wide-left' : ''}">${side(b.left)}${side(b.right)}</div>`;
    }
    case 'src': return srcLine(ctx, b.src);
    case 'sources': return renderSources(ctx, all);
    default: throw new Error(`未知のブロック: ${JSON.stringify(b).slice(0, 80)}`);
  }
}

function renderSectionsPage(ctx, data, all) {
  const sections = data.sections
    .map((s) => {
      seenIds(ctx.page.key, s.id);
      return `<section id="${esc(s.id)}"><h2>${ctx.t(s.title)}</h2>${s.lead ? `<p class="group-lead">${ctx.t(s.lead)}</p>` : ''}${renderPhotos(ctx, s.images)}${s.blocks.map((b) => renderBlock(ctx, b, all)).join('\n')}</section>`;
    })
    .join('\n');
  return `<div class="pagehead"><div><h1>${ctx.t(data.h1)}</h1><p class="lead">${ctx.t(data.lead)}</p></div></div>
${sections}`;
}

/** 引用しているすべての出典URLを集め、サイトごとにまとめる */
function collectSources() {
  const out = new Map();
  const add = (url, label) => { if (!out.has(url)) out.set(url, label); };
  const walk = (x) => {
    if (Array.isArray(x)) {
      if (x.length === 2 && x[0] && typeof x[0] === 'object' && 'ja' in x[0] && typeof x[1] === 'string' && /^https?:/.test(x[1])) add(x[1], x[0]);
      else x.forEach(walk);
    } else if (x && typeof x === 'object') {
      if (x.tb?.id) add(TB(x.tb.id)[1], TB(x.tb.id)[0]);
      Object.values(x).forEach(walk);
    }
  };
  PAGES.forEach((p) => walk(p.data));
  return out;
}

const HOSTS = {
  'shizuoka.pycon.jp': L('PyCon mini Shizuoka', 'PyCon mini Shizuoka'),
  'www.city.shizuoka.lg.jp': L('静岡市公式サイト', 'Shizuoka City official site'),
  'www.visit-shizuoka.com': L('静岡市観光公式サイト', 'Shizuoka City official tourism site'),
  'www.pref.shizuoka.jp': L('静岡県', 'Shizuoka Prefecture'),
  'www.maff.go.jp': L('農林水産省', 'Ministry of Agriculture, Forestry and Fisheries'),
  'www.mlit.go.jp': L('国土交通省', 'Ministry of Land, Infrastructure, Transport and Tourism'),
  'www.japan.travel': L('日本政府観光局', 'Japan National Tourism Organization'),
  'www.tosyokan.pref.shizuoka.jp': L('静岡県立中央図書館', 'Shizuoka Prefectural Central Library'),
  'www.ochanomachi-shizuokashi.jp': L('静岡市「お茶のまち静岡市」', 'Shizuoka City tea promotion site'),
  'jr-central.co.jp': L('JR東海', 'JR Central'),
  'railway.jr-central.co.jp': L('JR東海', 'JR Central'),
  'travel.jr-central.co.jp': L('JR東海', 'JR Central'),
  'global.jr-central.co.jp': L('JR東海', 'JR Central'),
  'www.shizutetsu.co.jp': L('静岡鉄道', 'Shizuoka Railway'),
  'train.shizutetsu.co.jp': L('静岡鉄道', 'Shizuoka Railway'),
  'ropeway.shizutetsu.co.jp': L('静岡鉄道', 'Shizuoka Railway'),
  'www.justline.co.jp': L('しずてつジャストライン', 'Shizutetsu Justline'),
  'www.jma.go.jp': L('気象庁', 'Japan Meteorological Agency'),
  'www.data.jma.go.jp': L('気象庁', 'Japan Meteorological Agency'),
  'tabelog.com': L('食べログ（利用者の投稿を含む二次情報）', 'Tabelog (secondary; includes user posts)'),
  'www.openstreetmap.org': L('OpenStreetMap（地図の略図の元データ）', 'OpenStreetMap (base data for the sketch map)'),
};

function renderSources(ctx, all) {
  const groups = new Map();
  for (const [url] of all) {
    const u = new URL(url);
    const key = HOSTS[u.hostname] ? HOSTS[u.hostname].ja : 'other';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(url);
  }
  const byName = new Map(Object.values(HOSTS).map((v) => [v.ja, v]));
  const order = [...[...byName.keys()].filter((k) => groups.has(k)), ...(groups.has('other') ? ['other'] : [])];
  const mergedName = (k) => (k === 'other' ? L('各施設・事業者の公式サイトほか', 'Official sites of facilities and operators, and others') : byName.get(k));
  const items = order
    .map((h) => {
      const urls = groups.get(h).sort();
      const links = urls
        .map((u) => { const x = new URL(u); return `<li><a class="ext" href="${esc(u)}" rel="noreferrer">${esc(x.hostname.replace(/^www\./, '') + decodeURIComponent(x.pathname + x.search).replace(/\/$/, ''))}</a></li>`; })
        .join('');
      const count = ctx.lang === 'ja' ? `${urls.length}件` : `${urls.length}`;
      return `<details class="srcgroup"><summary><b>${ctx.t(mergedName(h))}</b><span class="muted"> ${count}</span></summary><ul class="urls">${links}</ul></details>`;
    })
    .join('');
  return `<p class="small muted measure">${ctx.lang === 'ja' ? `情報の取得日: ${RETRIEVED}（${pick(RETRIEVED_LABEL, 'ja')}）。` : `Retrieved: ${RETRIEVED} (${pick(RETRIEVED_LABEL, 'en')}).`}</p>${items}`;
}

function renderHome(ctx, data) {
  const { lang, t } = ctx;
  const parts = MAP_PARTS.map((p) => ({ ...p, name: data.parts[p.key].name, href: ctx.href(data.parts[p.key].href) }));
  const copy = Object.fromEntries(Object.entries(data.map).filter(([k]) => k !== 'caption').map(([k, v]) => [k, pick(v, lang)]));
  const svg = figMap(lang, parts, copy);
  const legend = MAP_PARTS.map((p) => {
    const d = data.parts[p.key];
    let sub = pick(d.sub, lang);
    if (p.lon && p.key !== 'venue') {
      const km = haversineKm({ lat: p.lat, lon: p.lon }, VENUE);
      sub += lang === 'ja' ? `会場から直線で約${km.toFixed(1)} km。` : ` ${km.toFixed(1)} km from the venue in a straight line.`;
    }
    return `<li data-ref="${p.ref}"><a href="${esc(ctx.href(d.href))}" data-ref="${p.ref}"><span class="rn">${p.ref}</span><span class="tx"><span class="nm">${t(d.name)}</span><span class="sub">${esc(sub)}</span></span></a></li>`;
  }).join('');
  const dl = data.dl.map(([k, v]) => `<dt>${t(k)}</dt><dd>${t(v)}</dd>`).join('');
  const venueX = (VENUE.lon - MAP.lon0) / (MAP.lon1 - MAP.lon0);
  const count = (page) => page.data.groups?.reduce((n, g) => n + g.items.length, 0);
  const sheets = PAGES.filter((p) => p.key !== 'home')
    .map((p, i) => {
      const s = data.sheets[p.key];
      const c = count(p);
      const go = s.go.map(([id, label]) => `<a href="${esc(ctx.href(`${p.dir}/#${id}`))}">${t(label)}</a>`).join(' / ');
      return `<li><span class="sn">${lang === 'ja' ? 'シート' : 'Sheet'} ${String(i + 2).padStart(2, '0')}</span>
  <div><h3><a href="${esc(ctx.href(`${p.dir}/`))}">${t(p.nav)}</a></h3><p><b>${t(s.head)}</b></p><p>${t(s.body)}</p></div>
  <p class="go">${c ? `${c}${lang === 'ja' ? '件の項目' : ' entries'}<br>` : ''}${go}</p></li>`;
    })
    .join('\n');
  return `<div data-linkgroup>
<div class="titleblock">
  <div>
    <h1><span>${t(data.h1.main)}</span><span class="en" lang="${lang}">${t(data.h1.sub)}</span></h1>
    <p class="lead">${t(data.lead)}</p>
    <dl class="dl">${dl}</dl>
    <p class="stamp">${t(data.stamp)}</p>
  </div>
  <figure>
    <p class="fig-label">Fig.1</p>
    <div class="fig-scroll" data-center="${venueX.toFixed(3)}" tabindex="0" role="group" aria-label="${esc(copy.title)}">${svg}</div>
    <p class="map-hint">${lang === 'ja' ? '横にスクロールできる。' : 'Scrolls sideways.'}</p>
    <figcaption>${t(data.map.caption)}</figcaption>
  </figure>
</div>
<h2>${lang === 'ja' ? '符号の説明' : 'Index of numerals'}</h2>
<ol class="legend">${legend}</ol>
</div>
<h2>${lang === 'ja' ? 'シートの案内' : 'The sheets'}</h2>
<ul class="sheetlist">${sheets}</ul>`;
}

function nav(ctx) {
  const { lang, page } = ctx;
  const items = PAGES.map((p, i) => {
    const href = ctx.href(p.dir ? `${p.dir}/` : '');
    const cur = p.key === page.key ? ' aria-current="page"' : '';
    return `<li><a href="${esc(href)}"${cur}><span class="n">${String(i + 1).padStart(2, '0')}</span>${ctx.t(p.nav)}</a></li>`;
  }).join('');
  const other = lang === 'ja' ? 'en' : 'ja';
  const switchHref = other === 'en' ? `${ctx.prefix}en/${page.dir ? `${page.dir}/` : ''}` : `${ctx.prefix}${page.dir ? `${page.dir}/` : ''}` || './';
  const label = other === 'en' ? 'English' : '日本語';
  return `<nav aria-label="${lang === 'ja' ? 'シート索引' : 'Sheet index'}"><ul class="sheets">${items}<li class="langswitch"><a href="${esc(switchHref || './')}" lang="${other}" hreflang="${other}">${label}</a></li></ul></nav>`;
}

function pager(ctx) {
  const i = PAGES.findIndex((p) => p.key === ctx.page.key);
  const mk = (p, cls, label) => `<a class="${cls}" href="${esc(ctx.href(p.dir ? `${p.dir}/` : ''))}"><span class="pl">${label}</span><span class="pt">${ctx.t(p.nav)}</span></a>`;
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  return `<nav class="pager" aria-label="${ctx.lang === 'ja' ? '前後のシート' : 'Previous and next sheets'}">${prev ? mk(prev, 'prev', ctx.lang === 'ja' ? '前のシート' : 'Previous sheet') : ''}${next ? mk(next, 'next', ctx.lang === 'ja' ? '次のシート' : 'Next sheet') : ''}</nav>`;
}

function colophon(ctx) {
  const ja = ctx.lang === 'ja';
  return `<footer class="colophon">
  <p>${ja
    ? `PyCon mini Shizuoka 2027 参加者のための、ボランティアによる非公式の静岡案内。営業時間・料金・運行・休館は${RETRIEVED}（${pick(RETRIEVED_LABEL, 'ja')}）時点の情報で、2027年2月までに変わることがある。出発前に各項目の出典で確かめてほしい。`
    : `An unofficial volunteer guide to Shizuoka for PyCon mini Shizuoka 2027 attendees. Hours, prices, operations, and closures are as of ${RETRIEVED} (${pick(RETRIEVED_LABEL, 'en')}) and may change by February 2027. Check each entry's source before you go.`}</p>
  <p><a class="ext" href="https://shizuoka.pycon.jp/2027" rel="noreferrer">${ja ? 'PyCon mini Shizuoka 2027 公式サイト' : 'PyCon mini Shizuoka 2027 official site'}</a><br>
  <a href="${esc(ctx.href('about/#sources'))}">${ja ? '出典の一覧' : 'List of sources'}</a></p>
</footer>`;
}

function firstSentence(s) {
  const m = s.match(/^[\s\S]*?[。.](?:\s|$)/);
  return (m ? m[0] : s).trim();
}

function renderPage(page, lang, all, abs = false) {
  const ctx = makeCtx(lang, page, abs);
  const idx = PAGES.findIndex((p) => p.key === page.key);
  let main;
  if (page.key === 'home') main = renderHome(ctx, page.data);
  else if (page.kind === 'entries') main = renderEntriesPage(ctx, page.data);
  else main = renderSectionsPage(ctx, page.data, all);
  const title = lang === 'ja' ? `${pick(page.nav, 'ja')}｜静岡ガイド（PyCon mini Shizuoka 2027 参加者向け・非公式）` : `${pick(page.nav, 'en')} | Shizuoka guide for PyCon mini Shizuoka 2027 (unofficial)`;
  const desc = firstSentence(pick(page.data.lead, lang)).slice(0, 160);
  return `<!doctype html>
<html lang="${lang}">
<head>
${DESIGN_CONTRACT}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${ctx.asset('assets/img/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${ctx.asset('assets/css/site.css')}">
<script src="${ctx.asset('assets/js/site.js')}" defer></script>
</head>
<body>
<a class="skip" href="#main">${lang === 'ja' ? '本文へ' : 'Skip to content'}</a>
${sprite()}
<div class="desk"><div class="sheet">
  <div class="margin"><span><b>${lang === 'ja' ? '静岡ガイド' : 'Shizuoka guide'}</b> · PyCon mini Shizuoka 2027 ${lang === 'ja' ? '非公式' : 'unofficial'}</span><span>SHEET ${String(idx + 1).padStart(2, '0')} / ${String(PAGES.length).padStart(2, '0')}</span><span>${lang === 'ja' ? '取得日' : 'Retrieved'} ${RETRIEVED}</span></div>
  <div class="frame">
    <header>${nav(ctx)}</header>
    <main id="main">
${main}
    </main>
    ${pager(ctx)}
    ${colophon(ctx)}
  </div>
</div></div>
</body>
</html>
`;
}

function render404() {
  const ctx = makeCtx('ja', PAGES[0], true);
  const ctxEn = makeCtx('en', PAGES[0], true);
  return `<!doctype html>
<html lang="ja">
<head>
${DESIGN_CONTRACT}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>ページが見つかりません｜静岡ガイド</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body>
<div class="desk"><div class="sheet"><div class="frame">
  <main id="main">
    <h1>ページが見つかりません</h1>
    <p class="lead">指定されたページは、この図面集にはありません。アドレスを確かめるか、シート索引へ戻ってください。</p>
    <p class="lead" lang="en">This page is not on the sheets. Check the address, or return to the index.</p>
    <p><a href="${ctx.href('')}">静岡ガイド（日本語）</a>　<a href="${ctxEn.href('')}" lang="en">Shizuoka guide (English)</a></p>
  </main>
</div></div></div>
</body>
</html>
`;
}

function write(rel, content) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
}

const all = collectSources();
let count = 0;
for (const lang of ['ja', 'en']) {
  seen.clear();
  for (const page of PAGES) {
    const rel = join(lang === 'en' ? 'en' : '', page.dir, 'index.html');
    write(rel, renderPage(page, lang, all));
    count += 1;
  }
}
write('404.html', render404());
console.log(`built ${count} pages + 404.html, ${all.size} source URLs`);
