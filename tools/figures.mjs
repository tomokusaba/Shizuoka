// 図面（SVG）の生成。特許図面の流儀: 細線、ハッチング、番号と引出線。
// 色は CSS クラスで与える（CSP でインライン style を使わないため）。

import { esc, pick, VENUE, STATION } from './lib.mjs';
import { COAST, RIVERS, RAILS } from './geo.mjs';

/** 全ページ共通のパターン定義（ハッチング、点描、水の線） */
export const sprite = () => `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="hatch45" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="hp" d="M0 0V6"/></pattern>
    <pattern id="hatchWide" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path class="hp" d="M0 0V9"/></pattern>
    <pattern id="hatchDense" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="hp" d="M0 0V3.2"/></pattern>
    <pattern id="cross" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="hp" d="M0 0V7M0 0H7"/></pattern>
    <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle class="dp" cx="1.5" cy="1.5" r=".8"/><circle class="dp" cx="5" cy="5" r=".8"/></pattern>
    <pattern id="waves" width="14" height="9" patternUnits="userSpaceOnUse"><path class="hp" d="M0 6 Q3.5 2 7 6 T14 6"/></pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="arrowhead" d="M0 1 L10 5 L0 9 Z"/></marker>
  </defs>
</svg>`;

/** 経度・緯度 → 図面座標（静岡市の中心部から清水・三保まで）。縦横とも約48.7 px/km */
export const MAP = { lon0: 138.32, lon1: 138.545, lat0: 35.04, lat1: 34.915, w: 1000, h: 676 };
const X = (lon) => ((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w;
const Y = (lat) => ((MAP.lat0 - lat) / (MAP.lat0 - MAP.lat1)) * MAP.h;
const PX_PER_KM = MAP.w / ((MAP.lon1 - MAP.lon0) * 111.32 * Math.cos((35 * Math.PI) / 180));
export const pt = (lon, lat) => [Math.round(X(lon) * 10) / 10, Math.round(Y(lat) * 10) / 10];
const path = (pts, close = false) =>
  `M${pts.map(([lo, la]) => pt(lo, la).join(' ')).join(' L')}${close ? ' Z' : ''}`;

/** 陸地: 海岸線（南西→北東。OSM の約束で、進行方向の左が陸）を、図の外の北西側で閉じる */
const LAND = (() => {
  const [sx] = pt(...COAST[0]);
  const [ex] = pt(...COAST[COAST.length - 1]);
  return `${path(COAST)} L${ex} -90 L-30 -90 L-30 ${MAP.h + 90} L${sx} ${MAP.h + 90} Z`;
})();

/** 海の線（海岸線を沖へ少しずつずらす。陸にかかった部分は海の切り抜きで隠れる） */
const waterLines = () => {
  const d = path(COAST);
  return [1, 2, 3].map((k) => `<path class="water w${k}" transform="translate(${7 * k} ${8 * k})" d="${d}"/>`).join('');
};

/**
 * Fig.1: 静岡市の位置関係図
 * parts: [{ref, lon, lat, lx, ly, name, href, kind}]
 */
export function figMap(lang, parts, copy) {
  const [vx, vy] = pt(VENUE.lon, VENUE.lat);
  const rings = [1, 5, 10]
    .map((km) => `<circle class="ring" cx="${vx}" cy="${vy}" r="${(PX_PER_KM * km).toFixed(1)}"/>`)
    .join('');
  const ringLabels = [1, 5, 10]
    .map((km) => {
      const a = km === 1 ? Math.PI * 0.78 : Math.PI * 0.3; // 1 km は左下、ほかは右下にラベル
      const x = vx + Math.cos(a) * PX_PER_KM * km;
      const y = vy + Math.sin(a) * PX_PER_KM * km;
      return `<text class="ringtxt" x="${x.toFixed(1)}" y="${(y + 16).toFixed(1)}" text-anchor="middle">${km} km</text>`;
    })
    .join('');
  const items = parts
    .map((p) => {
      const [tx, ty] = p.lon ? pt(p.lon, p.lat) : [p.tx, p.ty];
      const mx = (p.lx + tx) / 2 + (ty - p.ly) * 0.18;
      const my = (p.ly + ty) / 2 - (tx - p.lx) * 0.18;
      const subject = p.kind === 'subject' ? ' is-subject' : '';
      const mark =
        p.kind === 'subject'
          ? `<circle class="mark-ring" cx="${tx}" cy="${ty}" r="10"/><circle class="mark" cx="${tx}" cy="${ty}" r="4"/>`
          : p.kind === 'station'
            ? `<rect class="mark" x="${tx - 5.5}" y="${ty - 5.5}" width="11" height="11"/>`
            : p.kind === 'edge'
              ? ''
              : `<circle class="mark" cx="${tx}" cy="${ty}" r="4.5"/>`;
      const name = pick(p.name, lang);
      const tip = p.kind === 'edge' ? '' : `<title>${esc(`${p.ref} ${name}`)}</title>`;
      return `<a class="part${subject}" href="${esc(p.href)}" data-ref="${p.ref}" aria-label="${esc(`${p.ref}: ${name}`)}">${tip}
      <path class="leader" pathLength="1" d="M${p.lx} ${p.ly} Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx} ${ty}"${p.kind === 'edge' ? ' marker-end="url(#arrow)"' : ''}/>${mark}
      <circle class="hit" cx="${p.lx}" cy="${p.ly}" r="22"/>
      <text class="refnum" x="${p.lx}" y="${p.ly + 7}" text-anchor="middle">${p.ref}</text></a>`;
    })
    .join('\n');
  const [abx, aby] = pt(138.381, 34.951);
  const [rlx, rly] = pt(138.427, 34.9805);
  const scale = PX_PER_KM * 2;
  // 断面線 3–3: 日本平（20）から久能山（22）を通って海へ。Fig.3 の断面の位置
  const [sax, say] = pt(138.46516, 34.96893);
  const [sbx, sby] = pt(138.4676, 34.96479);
  const slen = Math.hypot(sbx - sax, sby - say);
  const [ux, uy] = [(sbx - sax) / slen, (sby - say) / slen];
  const s0 = [sax - ux * 46, say - uy * 46];
  const s1 = [sbx + ux * 64, sby + uy * 64];
  // 「3」は線の西側に置く（日本平・久能山の番号は東側にある）
  const secTag = ([x, y]) => `<text class="sectxt" x="${(x - uy * 18).toFixed(1)}" y="${(y + ux * 18 + 9).toFixed(1)}" text-anchor="middle">3</text>`;
  const section = `<g class="section-line" aria-hidden="true"><path class="secline" d="M${s0[0].toFixed(1)} ${s0[1].toFixed(1)} L${s1[0].toFixed(1)} ${s1[1].toFixed(1)}"/>${secTag(s0)}${secTag(s1)}</g>`;
  return `<svg class="fig fig-map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-labelledby="map-t map-d">
  <title id="map-t">${esc(copy.title)}</title>
  <desc id="map-d">${esc(copy.desc)}</desc>
  <defs>
    <clipPath id="seaclip"><path clip-rule="evenodd" d="M0 0H${MAP.w}V${MAP.h}H0Z ${LAND}"/></clipPath>
    <clipPath id="frameclip"><rect width="${MAP.w}" height="${MAP.h}"/></clipPath>
  </defs>
  <rect class="paper" width="${MAP.w}" height="${MAP.h}"/>
  <g clip-path="url(#seaclip)">${waterLines()}<path class="swell" d="M360 610 h110 M420 645 h90 M560 560 h120 M640 610 h100 M860 520 h90 M800 470 h70 M900 420 h70"/></g>
  <g clip-path="url(#frameclip)">
    <path class="land" d="${LAND}"/>
    <path class="coast" d="${path(COAST)}"/>
    <g class="rings">${rings}${ringLabels}</g>
    ${Object.values(RIVERS).map((r) => `<path class="river-o" d="${path(r)}"/>`).join('')}
    ${Object.values(RIVERS).map((r) => `<path class="river-i" d="${path(r)}"/>`).join('')}
    <path class="rail-o" d="${path(RAILS.tokaido)}"/><path class="rail-i" d="${path(RAILS.tokaido)}"/>
    <path class="rail2-o" d="${path(RAILS.shizutetsu)}"/><path class="rail2-i" d="${path(RAILS.shizutetsu)}"/>
  </g>
  <text class="maptxt" x="${rlx}" y="${rly}" transform="rotate(-26 ${rlx} ${rly})">${esc(copy.rail)}</text>
  <text class="maptxt" x="${abx}" y="${aby}" transform="rotate(72 ${abx} ${aby})">${esc(copy.abe)}</text>
  <text class="maptxt sea" x="430" y="600">${esc(copy.bay)}</text>
  <text class="maptxt" x="${pt(138.47, 35.006)[0]}" y="${pt(138.47, 35.006)[1]}" text-anchor="middle">${esc(copy.shizutetsu)}</text>
  <g class="north" transform="translate(956 70)"><path class="ln" d="M0 28V-26"/><path class="arrowhead" d="M0 -34 L-8 -14 L8 -14 Z"/><text class="maptxt" y="-42" text-anchor="middle">N</text></g>
  <g class="scalebar" transform="translate(${(960 - scale).toFixed(1)} 652)"><path class="ln" d="M0 0H${scale.toFixed(1)}M0 -6V6M${scale.toFixed(1)} -6V6"/><text class="maptxt" x="${(scale / 2).toFixed(1)}" y="-12" text-anchor="middle">2 km</text></g>
  ${section}
  ${items}
  <rect class="sheetline" x="1" y="1" width="${MAP.w - 2}" height="${MAP.h - 2}"/>
</svg>`;
}

/** 地図で使う番号付きの部品の定義（ホーム用）。lx,ly は番号を置く位置。座標は OpenStreetMap による概略値 */
export const MAP_PARTS = [
  { ref: 10, kind: 'subject', lon: VENUE.lon, lat: VENUE.lat, lx: 412, ly: 286, key: 'venue' },
  { ref: 12, kind: 'station', lon: STATION.lon, lat: STATION.lat, lx: 352, ly: 432, key: 'station' },
  { ref: 14, lon: 138.38298, lat: 34.97928, lx: 300, ly: 214, key: 'sunpu' },
  { ref: 16, lon: 138.37547, lat: 34.98344, lx: 176, ly: 250, key: 'sengen' },
  { ref: 18, lon: 138.40792, lat: 34.95656, lx: 470, ly: 520, key: 'toro' },
  { ref: 20, lon: 138.46516, lat: 34.96893, lx: 700, ly: 330, key: 'nihondaira' },
  { ref: 22, lon: 138.4676, lat: 34.96479, lx: 770, ly: 440, key: 'kunozan' },
  { ref: 24, lon: 138.52252, lat: 34.99559, lx: 930, ly: 330, key: 'miho' },
  { ref: 26, lon: 138.49276, lat: 35.01083, lx: 690, ly: 96, key: 'shimizu' },
  { ref: 28, lon: 138.33846, lat: 34.95002, lx: 80, ly: 392, key: 'mariko' },
  { ref: 30, lon: 138.36839, lat: 34.92366, lx: 112, ly: 600, key: 'mochimune' },
  { ref: 32, lon: 138.44631, lat: 34.99192, lx: 520, ly: 176, key: 'kusanagi' },
  { ref: 34, kind: 'edge', tx: 930, ty: 4, lx: 900, ly: 52, key: 'yui' },
  { ref: 36, kind: 'edge', tx: 548, ty: 6, lx: 520, ly: 56, key: 'fuji' },
];

/** 引出線つきの番号（図中の静的な部品） */
const lab = (n, [mx, my], [nx, ny]) => {
  const dx = nx - mx, dy = ny - my, len = Math.hypot(dx, dy) || 1;
  const tx = nx + (dx / len) * 30, ty = ny + (dy / len) * 18 + 10;
  return `<g class="part flat" data-ref="${n}"><path class="leader static" d="M${mx} ${my} L${nx} ${ny}"/><circle class="mark" cx="${mx}" cy="${my}" r="3.5"/><text class="refnum" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle">${n}</text></g>`;
};

/** Fig.2: 静岡おでんの模式図（鍋の断面と、皿に取った串） */
export function figOden(lang, copy) {
  return `<svg class="fig fig-oden" viewBox="0 0 600 340" role="img" aria-labelledby="od-t od-d">
  <title id="od-t">${esc(copy.title)}</title>
  <desc id="od-d">${esc(copy.desc)}</desc>
  <rect class="paper" width="600" height="340"/>
  <defs><clipPath id="potclip"><path d="M40 196 L330 196 L314 300 L56 300 Z"/></clipPath></defs>
  <path class="skewer" d="M112 316 L136 70"/>
  <path class="skewer" d="M232 316 L222 58"/>
  <path class="hanpen" d="M100 150 A44 44 0 0 1 176 112 Z"/>
  <path class="hanpen-tex" d="M106 146 A38 38 0 0 1 170 114 Z"/>
  <path class="suji" d="M196 92 q14 -14 28 0 t28 0 l-2 18 q-14 -12 -26 0 t-28 0 Z"/>
  <path class="suji" d="M198 132 q14 -14 28 0 t26 0 l-2 18 q-12 -12 -26 0 t-28 0 Z"/>
  <g clip-path="url(#potclip)"><rect class="broth" x="30" y="212" width="310" height="100"/></g>
  <path class="brothline" d="M44 212 H326"/>
  <path class="pot" d="M28 190 H342 M40 196 L56 300 H314 L330 196"/>
  <path class="pot" d="M28 190 v-10 M342 190 v-10"/>
  <ellipse class="dish" cx="470" cy="262" rx="104" ry="26"/>
  <ellipse class="dish-in" cx="470" cy="258" rx="76" ry="15"/>
  <path class="skewer" d="M386 250 L560 238"/>
  <path class="hanpen" d="M420 250 A28 28 0 0 1 472 247 Z"/>
  <path class="suji" d="M486 240 q10 -10 20 0 t20 0 l-1 12 q-10 -8 -19 0 t-20 0 Z"/>
  <path class="powder" d="M410 206 q60 -26 130 0 l-10 34 q-54 -12 -110 0 Z"/>
  <path class="ln" d="M470 150 V188" marker-end="url(#arrow)"/>
  <text class="figtxt" x="470" y="138" text-anchor="middle">${esc(copy.sprinkle)}</text>
  ${lab(202, [127, 166], [70, 60])}${lab(204, [140, 132], [70, 110])}${lab(206, [240, 140], [300, 104])}${lab(208, [250, 262], [362, 300])}${lab(210, [490, 222], [530, 170])}
</svg>`;
}

/** Fig.3: 日本平から久能山・駿河湾への断面（模式図。縦方向は強調、横方向は縮尺どおりでない） */
export function figSection(lang, copy) {
  const y0 = 380; // 海面
  const k = 0.9; // px / m（縦方向）
  const h = (m) => (y0 - m * k).toFixed(1);
  const ground = `M0 440 L0 ${h(150)} C60 ${h(190)} 150 ${h(270)} 250 ${h(300)} L300 ${h(307)} L340 ${h(300)} C400 ${h(240)} 440 ${h(130)} 490 ${h(120)} C540 ${h(130)} 580 ${h(200)} 610 ${h(214)} L670 ${h(216)} C720 ${h(200)} 760 ${h(90)} 800 ${h(10)} L812 ${y0} L1000 ${y0} L1000 440 Z`;
  const stairs = [[806, 372], [760, 352], [790, 330], [744, 300], [776, 276], [724, 250], [744, 226], [690, 206]];
  const steps = stairs.map(([x, y]) => `${x} ${y}`).join(' L');
  // ゴンドラは索道の中ほど（2次ベジェの t=0.5）に吊るす
  const gx = (318 + 2 * 470 + 612) / 4;
  const gy = (Number(h(318)) + 2 * Number(h(170)) + Number(h(232))) / 4;
  return `<svg class="fig fig-section" viewBox="0 0 1000 440" role="img" aria-labelledby="sec-t sec-d">
  <title id="sec-t">${esc(copy.title)}</title>
  <desc id="sec-d">${esc(copy.desc)}</desc>
  <rect class="paper" width="1000" height="440"/>
  <path class="sea-fill" d="M812 ${y0} H1000 V440 H812Z"/>
  <path class="ground-fill" d="${ground}"/>
  <path class="coast" d="${ground.replace(/ L1000 440 Z$/, '').replace(/^M0 440 L0/, 'M0')}"/>
  <path class="sealevel" d="M0 ${y0} H1000"/>
  <path class="tower" d="M284 ${h(307)} V${h(338)} H316 V${h(307)} M278 ${h(338)} H322 L310 ${h(350)} H290 Z"/>
  <path class="shrine" d="M622 ${h(216)} V${h(236)} H668 V${h(216)} M612 ${h(236)} L645 ${h(256)} L678 ${h(236)} Z"/>
  <path class="cable" d="M318 ${h(318)} Q470 ${h(170)} 612 ${h(232)}"/>
  <rect class="gondola" x="${(gx - 13).toFixed(1)}" y="${(gy + 8).toFixed(1)}" width="26" height="18"/>
  <path class="cable" d="M${gx.toFixed(1)} ${gy.toFixed(1)} V${(gy + 8).toFixed(1)}"/>
  <path class="stair" d="M${steps}"/>
  <path class="dim" d="M210 ${y0} V${h(307)}" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <path class="ext" d="M200 ${h(307)} H296"/>
  <text class="dimtxt" x="196" y="${(Number(h(307)) - 12).toFixed(1)}" text-anchor="end">${esc(copy.h1)}</text>
  <path class="dim" d="M880 ${y0} V${h(216)}" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <path class="ext" d="M672 ${h(216)} H890"/>
  <text class="dimtxt" x="994" y="${(Number(h(216)) - 18).toFixed(1)}" text-anchor="end">${esc(copy.h2)}</text>
  ${lab(302, [300, Number(h(344))], [250, 40])}${lab(304, [400, Number(h(232))], [420, 70])}${lab(306, [645, Number(h(246))], [640, 70])}${lab(308, [760, 352], [690, 400])}${lab(310, [930, 412], [960, 330])}
  <text class="figtxt" x="20" y="428">${esc(copy.note)}</text>
</svg>`;
}

/** Fig.4: 駿府城の縄張りの模式図（三重の堀に囲まれた輪郭式） */
export function figSunpu(lang, copy) {
  const moat = (x, y, w, hh, t, cls = '') =>
    `<path class="moat${cls}" fill-rule="evenodd" d="M${x} ${y}h${w}v${hh}h${-w}Z M${x + t} ${y + t}v${hh - 2 * t}h${w - 2 * t}v${-(hh - 2 * t)}Z"/>`;
  return `<svg class="fig fig-sunpu" viewBox="0 -24 560 476" role="img" aria-labelledby="sp-t sp-d">
  <title id="sp-t">${esc(copy.title)}</title>
  <desc id="sp-d">${esc(copy.desc)}</desc>
  <rect class="paper" y="-24" width="560" height="476"/>
  <rect class="ward" x="40" y="40" width="440" height="360"/>
  ${moat(40, 40, 440, 360, 16)}
  <rect class="ward2" x="96" y="92" width="328" height="256"/>
  ${moat(96, 92, 328, 256, 16)}
  <rect class="ward3" x="168" y="150" width="184" height="140"/>
  ${moat(168, 150, 184, 140, 12, ' filled')}
  <rect class="keep" x="190" y="170" width="56" height="50"/>
  <path class="ln" d="M190 170 L246 220 M246 170 L190 220"/>
  <rect class="yagura" x="400" y="324" width="18" height="18"/>
  <rect class="gate" x="408" y="286" width="16" height="22"/>
  <rect class="yagura" x="102" y="324" width="18" height="18"/>
  <g class="north" transform="translate(522 70)"><path class="ln" d="M0 24V-22"/><path class="arrowhead" d="M0 -30 L-7 -12 L7 -12 Z"/><text class="maptxt" y="-36" text-anchor="middle">N</text></g>
  <path class="ln" d="M524 416 L548 440" marker-end="url(#arrow)"/>
  <text class="figtxt small" x="518" y="430" text-anchor="end">${esc(copy.toVenue)}</text>
  ${lab(402, [218, 195], [130, 126])}${lab(404, [260, 156], [306, 128])}${lab(406, [220, 100], [262, 78])}${lab(408, [300, 48], [330, 18])}${lab(410, [409, 333], [496, 356])}${lab(412, [416, 297], [496, 262])}${lab(414, [111, 333], [60, 420])}
</svg>`;
}

/** Fig.5: プラモデルのランナー（部品の枠）の模式図 */
export function figRunner(lang, copy) {
  return `<svg class="fig fig-runner" viewBox="-30 -30 660 430" role="img" aria-labelledby="rn-t rn-d">
  <title id="rn-t">${esc(copy.title)}</title>
  <desc id="rn-d">${esc(copy.desc)}</desc>
  <rect class="paper" x="-30" y="-30" width="660" height="430"/>
  <rect class="runner" x="30" y="40" width="540" height="290" rx="10"/>
  <rect class="runner-in" x="42" y="52" width="516" height="266" rx="6"/>
  <path class="runner-bar" d="M42 185 H558 M300 52 V318"/>
  <rect class="tag" x="52" y="10" width="92" height="40"/>
  <text class="tagtxt" x="98" y="38" text-anchor="middle">A</text>
  <path class="gate-ln" d="M170 150 V185 M170 220 V185 M430 150 V185 M430 228 V185 M300 112 H264 M300 270 H262 M336 112 H300 M336 262 H300"/>
  <path class="piece" d="M96 150 L170 70 L244 150 Z"/>
  <path class="ln" d="M144 98 L156 104 L170 92 L184 104 L196 98"/>
  <path class="piece" d="M372 150 V112 H392 V100 H468 V112 H488 V150 Z M380 112 L430 80 L480 112"/>
  <path class="piece" d="M130 290 C130 240 190 220 214 220 C214 256 190 290 130 290 Z"/>
  <path class="ln" d="M134 286 L208 226"/>
  <path class="piece" d="M370 270 L400 228 L430 270 Z"/>
  <circle class="piece" cx="452" cy="250" r="18"/>
  <rect class="piece" x="480" y="234" width="36" height="34"/>
  <path class="ln" d="M350 250 H536"/>
  ${lab(502, [80, 326], [60, 372])}${lab(504, [170, 202], [232, 214])}${lab(506, [170, 128], [272, 40])}${lab(508, [136, 18], [196, -6])}
</svg>`;
}
