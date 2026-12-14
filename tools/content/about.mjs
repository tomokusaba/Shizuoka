// 「出典」ページ: 作り方、印の見方、食べログと口コミの扱い、図と地図のデータ、出典の一覧
import { L } from '../lib.mjs';
import { OSM } from './src.mjs';

export const about = {
  title: L('出典', 'Sources'),
  h1: L('このガイドの作り方', 'How this guide was made'),
  lead: L(
    '誰が、いつ、何を根拠に書いたのかを、ここに全部並べる。観光の情報は変わるので、どの情報も「取得日」と「出典」がセットになっている。',
    'Who wrote it, when, and on what basis, all in one place. Tourist information changes, so every fact here comes with a retrieval date and a source.',
  ),
  sections: [
    {
      id: 'principle',
      title: L('作り方と、印の見方', 'Method, and how to read the marks'),
      blocks: [
        {
          type: 'p',
          t: [
            L('このガイドは、PyCon mini Shizuoka 2027に参加する人のための、ボランティアによる非公式の案内。PyCon mini Shizuokaの運営、静岡市、会場、各店・各施設とは関係がない。', 'This is an unofficial volunteer guide for people attending PyCon mini Shizuoka 2027. It has no connection with the PyCon mini Shizuoka organizers, Shizuoka City, the venue, or any shop or facility.'),
            L('静岡市公式サイト、静岡市観光公式サイト、静岡県公式サイト、国の省庁のページ、各施設・各店・交通事業者の公式サイトを一次情報として当たった。百科事典サイトや個人のブログは根拠に使っていない。', 'We went first to the official sites of Shizuoka City, its tourism site, Shizuoka Prefecture, national ministries, and each facility, shop, and transport operator. Encyclopedia sites and personal blogs were not used as evidence.'),
            L('情報の取得日は2026年12月14日。2027年2月の営業時間・料金・運行・休館はまだ決まっていないものが多いので、出発前に、各項目の出典リンクで確かめてほしい。', 'Information was retrieved on 14 December 2026. Many hours, prices, operations, and closures for February 2027 are not fixed yet, so check each entry\'s source link before you go.'),
          ],
        },
        {
          type: 'contacts',
          title: L('印の意味', 'What the marks mean'),
          rows: [
            { k: L('確認済み', 'Verified'), v: L('取得日に、公式ページで内容を確かめた。', 'We checked the content on an official page on the retrieval date.') },
            { k: L('要確認', 'Check'), v: L('時間・料金・休みなどが公式に載っていない、年や月で変わりやすい、二次情報による、または資料どうしが食い違っている。出典リンクで確かめる。', 'Hours, prices, or closing days are not published officially, change by year or month, come from secondary information, or sources disagree. Confirm at the source link.') },
            { k: L('推測', 'Guess'), v: L('公式の記載ではなく、筆者の見積りや提案。プランのページで、公式の案内と分けて印をつけた。', 'Not from an official source but the author\'s estimate or suggestion. Marked apart from official guidance on the Plan sheet.') },
            { k: L('筆者の選', 'Author\'s pick'), v: L('筆者が静岡に来ると必ず寄る店。', 'A place the author always visits in Shizuoka.') },
            { k: L('○ △ ×（3日間）', '○ △ × (the three days)'), v: L('公表されている定休日のルールから、2027年2月26日（金）・27日（土）・28日（日）を計算した目安。○は定休日などに当たらない、△は要確認、×は休みに当たる見込み。26日が2月の最終平日であることも織り込んでいる。実際の営業カレンダーではない。', 'A hint worked out from published closing rules for Fri 26, Sat 27, and Sun 28 February 2027: a circle means no closing rule applies, a triangle means check, and a cross means closed. It accounts for the 26th being the last weekday of February. It is not an actual opening calendar.') },
            { k: L('年号の併記', 'Differing years'), v: L('資料によって年号や数字が違うものは、片方を選ばず、両方と出典を並べた。', 'Where sources give different years or figures, we show both with their sources instead of picking one.') },
          ],
        },
      ],
    },
    {
      id: 'tabelog',
      title: L('食べログと口コミの扱い', 'How Tabelog and reviews are used'),
      lead: L('食べログを使ったのは、筆者の選の「戸隠」だけ。次のルールで書いた。', 'Tabelog is used only for Togakushi, the author\'s pick, under these rules.'),
      blocks: [
        {
          type: 'note',
          title: L('ルール', 'The rules'),
          items: [
            L('食べログから使ったのは、点数、口コミ件数、予算の帯、住所、電話、支払い方法、禁煙の別といった数字や事実だけ。取得日は2026年12月14日。', 'From Tabelog we used only numbers and facts: score, review count, budget band, address, phone, payment methods, and smoking policy. Retrieved on 14 December 2026.'),
            L('食べログには戸隠の営業時間と定休日が載っていないため、○△×は△（要確認）にしている。', 'Tabelog lists no hours or closing day for Togakushi, so its marks are all triangles ("check").'),
            L('口コミは、読んで傾向を要約したもの。本文の引用も、写真の転載もしていない。食べログへのリンクから、元の口コミを読める。', 'Reviews were read and their tendencies summarized. We do not quote review text or reuse photos. The Tabelog link leads to the originals.'),
            L('予算は、食べログの「予算（口コミ集計）」の区分だけを載せた。口コミの本文にだけ出てくる値段は使っていない。', 'Budgets are only Tabelog\'s "budget (aggregated from reviews)" bands. Prices that appear only in review text are not used.'),
            L('食べログは利用者の投稿を含む二次情報で、誤りや古い内容がありうる。', 'Tabelog includes user posts and can be wrong or out of date.'),
            L('「初めてなら」の料理は、公式サイトなどの紹介にある料理からの提案。', 'The "For a first visit" dishes are suggestions taken from official descriptions.'),
          ],
        },
      ],
    },
    {
      id: 'media',
      title: L('図と地図について', 'About figures and the map'),
      blocks: [
        {
          type: 'p',
          t: [
            L('図はすべて、このガイドのために描いた原画のSVG。断面図・縄張り図・模式図は概略で、測量図や設計図ではない。写真は載せていない。', 'All figures are original SVG drawings made for this guide. The section, castle layout, and schematics are sketches, not surveys or plans. There are no photographs.'),
            L('Fig.1の海岸線・川・線路は、OpenStreetMapのデータ（© OpenStreetMap contributors、ODbL）を簡略化して描いた。施設の位置も、OpenStreetMapや市の観光サイトの地図による概略値。', 'The coastline, rivers, and railways in Fig.1 are simplified from OpenStreetMap data (© OpenStreetMap contributors, ODbL). Facility positions are also approximate, from OpenStreetMap and the city tourism site\'s maps.'),
          ],
        },
        { type: 'src', src: [OSM] },
      ],
    },
    {
      id: 'tech',
      title: L('このサイトについて', 'About this site'),
      blocks: [
        {
          type: 'p',
          t: [
            L('静的なHTML・CSS・JavaScriptだけでできている。外部サービスへの通信はなく、アクセス解析も入れていない。JavaScriptがなくても、すべての情報を読める。絞り込みと番号のハイライトだけが、JavaScriptで動く。', 'It is built only from static HTML, CSS, and JavaScript. It makes no requests to external services and has no analytics. All information can be read without JavaScript; only the filters and numeral highlighting use it.'),
            L('印刷すると、リンクのURLが文中に出る。', 'When printed, link URLs appear in the text.'),
          ],
        },
      ],
    },
    {
      id: 'sources',
      title: L('出典の一覧', 'List of sources'),
      lead: L('このガイドが引用しているページを、サイトごとにまとめた。開くと、すべてのリンクが見られる。', 'The pages cited in this guide, grouped by site. Open a group to see every link.'),
      blocks: [{ type: 'sources' }],
    },
  ],
};
