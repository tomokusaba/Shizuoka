// ホーム: タイトルブロック、Fig.1（位置関係図）の部品、各シートの案内
import { L } from '../lib.mjs';

export const home = {
  title: L('静岡', 'Shizuoka'),
  h1: { main: L('静岡', 'Shizuoka'), sub: L('PyCon mini Shizuoka 2027 参加者のための観光案内', 'A visitor\'s guide for PyCon mini Shizuoka 2027 attendees') },
  lead: L(
    'PyCon mini Shizuoka 2027の会場は、静岡市の中心、新静岡駅の隣。徳川家康が晩年を過ごした駿府の城下町で、南に駿河湾、北東の空に富士山がある。カンファレンスの週末には、会場から歩ける通りで静岡おでん祭も開かれる。会議の合間に歩ける範囲から、日曜に足をのばせる日本平・久能山・清水・三保・丸子まで、静岡の良いところを「食べる」「観る」「歴史」「文化」の四つの面から案内する。',
    'PyCon mini Shizuoka 2027 takes place in the heart of Shizuoka city, next to Shin-Shizuoka Station. This is Sunpu, the castle town where Tokugawa Ieyasu spent his last years, with Suruga Bay to the south and Mt. Fuji in the northeastern sky. On the conference weekend, the Shizuoka Oden Festival runs on a street within walking distance of the venue. From places you can walk to between sessions to Nihondaira, Kunozan, Shimizu, Miho, and Mariko for the Sunday after, this guide covers Shizuoka from four sides: eating, seeing, history, and culture.',
  ),
  dl: [
    [L('会期', 'Date'), L('2027年2月27日（土）。懇親会も同じ日（会場は未発表）。', 'Saturday 27 February 2027, with the party the same day (venue to be announced).')],
    [L('会場', 'Venue'), L('静岡市コ・クリエーションスペース & B-nest（ペガサート7階、静岡市葵区御幸町3-21）', 'Shizuoka City Co-Creation Space & B-nest (Pegasart 7F, Miyuki-cho 3-21, Aoi-ku)')],
    [L('駅から', 'From the station'), L('JR静岡駅北口から徒歩約5分、静鉄 新静岡駅から約1分（PyCon公式）', 'About 5 min on foot from JR Shizuoka north exit, 1 min from Shizutetsu Shin-Shizuoka (PyCon official)')],
    [L('東京から', 'From Tokyo'), L('新幹線ひかりで約1時間、こだまで約1時間30分。のぞみは停まらない。', 'About 1 hour by Hikari or 1 h 30 min by Kodama shinkansen. Nozomi does not stop.')],
    [L('観光案内所', 'Tourist office'), L('静岡市総合観光案内所（JR静岡駅北口）、9:00〜17:45、TEL 054-253-1170', 'Shizuoka City General Tourist Information Center (JR Shizuoka north exit), 9:00–17:45, +81-54-253-1170')],
  ],
  stamp: L(
    'PyCon mini Shizuoka 非公式の、ボランティアによる案内。カンファレンスの公式情報は PyCon mini Shizuoka 2027 の公式サイトで確認してください。',
    'An unofficial volunteer guide, not run by PyCon mini Shizuoka. For conference information, see the official PyCon mini Shizuoka 2027 site.',
  ),
  map: {
    title: L('Fig.1 静岡市の中心部から清水・三保までの位置関係図', 'Fig.1 Positional map from central Shizuoka to Shimizu and Miho'),
    desc: L(
      '会場（番号10）を中心に、1 km・5 km・10 kmの円を引いた略図。北は上。安倍川が西を南へ流れ、JR東海道線と静鉄が北東の清水へ延びる。東に日本平と久能山、その先に三保半島が駿河湾へ突き出す。番号は下の符号の説明に対応する。',
      'A sketch centered on the venue (numeral 10), with circles at 1, 5, and 10 km. North is up. The Abe River runs south on the west side; the JR Tokaido Line and the Shizutetsu line run northeast to Shimizu. Nihondaira and Kunozan lie to the east, and beyond them the Miho peninsula hooks into Suruga Bay. Numerals match the index below.',
    ),
    rail: L('JR東海道線', 'JR Tokaido Line'),
    abe: L('安倍川', 'Abe River'),
    bay: L('駿河湾', 'Suruga Bay'),
    shizutetsu: L('静鉄', 'Shizutetsu'),
    caption: L(
      '海岸線・川・線路はOpenStreetMapのデータ（© OpenStreetMap contributors）を簡略化した略図で、測量図ではない。番号は、符号の説明と各シートの項目にそろえてある。円は会場からの直線距離。一点鎖線3–3は、Fig.3（観る）の断面の位置。',
      'Coastline, rivers, and railways are simplified from OpenStreetMap data (© OpenStreetMap contributors), for orientation, not a survey. The numerals match the index and the entries on each sheet. Circles show straight-line distance from the venue. The chain line 3–3 marks the section drawn in Fig.3 (See).',
    ),
  },
  parts: {
    venue: { name: L('ペガサート7階（会場）', 'Pegasart 7F (venue)'), sub: L('PyCon mini Shizuoka 2027の会場。新静岡駅の隣。', 'The PyCon mini Shizuoka 2027 venue, next to Shin-Shizuoka Station.'), href: 'access/#venue' },
    station: { name: L('JR静岡駅', 'JR Shizuoka Station'), sub: L('新幹線の駅。会場へは北口から。', 'The shinkansen station; use the north exit for the venue.'), href: 'access/#station' },
    sunpu: { name: L('駿府城公園', 'Sunpu Castle Park'), sub: L('家康が晩年を過ごした城の跡。', 'The castle where Ieyasu spent his last years.'), href: 'history/#sunpu-castle' },
    sengen: { name: L('静岡浅間神社', 'Shizuoka Sengen Shrine'), sub: L('竹千代の元服の地と伝わる。', 'Where Takechiyo is said to have come of age.'), href: 'history/#sengen' },
    toro: { name: L('登呂遺跡', 'Toro Site'), sub: L('弥生時代の水田とムラ。', 'Yayoi-period paddies and village.'), href: 'history/#toro' },
    nihondaira: { name: L('日本平と夢テラス', 'Nihondaira and Yume Terrace'), sub: L('標高307 mの丘から富士山と駿河湾。', 'Mt. Fuji and the bay from a 307 m hill.'), href: 'see/#yume-terrace' },
    kunozan: { name: L('久能山東照宮', 'Kunozan Toshogu'), sub: L('家康が最初に葬られた山。社殿は国宝。', 'Where Ieyasu was first buried; the halls are National Treasures.'), href: 'history/#kunozan' },
    miho: { name: L('三保松原', 'Miho no Matsubara'), sub: L('世界遺産「富士山」の構成資産。', 'Part of the Fujisan World Heritage property.'), href: 'see/#miho' },
    shimizu: { name: L('清水港', 'Shimizu Port'), sub: L('まぐろ、ドリームプラザ、ちびまる子ちゃん。', 'Tuna, Dream Plaza, and Chibi Maruko-chan.'), href: 'see/#dreamplaza' },
    mariko: { name: L('丸子宿', 'Mariko-juku'), sub: L('とろろ汁の丁子屋と、手しごとの匠宿。', 'Chojiya\'s grated-yam soup and the Takumishuku craft center.'), href: 'eat/#chojiya' },
    mochimune: { name: L('用宗港', 'Mochimune Port'), sub: L('しらすの港。2月は禁漁期間。', 'A whitebait port; closed season in February.'), href: 'eat/#donburi' },
    kusanagi: { name: L('静岡県立美術館', 'Shizuoka Prefectural Museum of Art'), sub: L('草薙の丘、ロダン館。', 'On the Kusanagi hill, with the Rodin Wing.'), href: 'see/#spmoa' },
    yui: { name: L('由比宿（図の外、北東）', 'Yui-juku (off the sheet, northeast)'), sub: L('桜えびの港と東海道の宿場。', 'The sakura-shrimp port and a Tokaido post town.'), href: 'history/#yui' },
    fuji: { name: L('富士山（図の外、北東）', 'Mt. Fuji (off the sheet, northeast)'), sub: L('晴れた日に、県庁の21階や日本平から見える。', 'Visible on clear days from the prefectural office\'s 21st floor and Nihondaira.'), href: 'see/#fujiview' },
  },
  sheets: {
    eat: {
      head: L('静岡おでん、とろろ汁、まぐろ、いちご、そして筆者の選のそば', 'Shizuoka oden, grated-yam soup, tuna, strawberries, and the author\'s soba'),
      body: L('会期の3日間に開かれる静岡おでん祭を中心に、会場の周りの店、足をのばして食べる名物、名物の基本、おみやげまで。2月下旬に食べられないもの（生しらす、生の桜えび）もはっきり書いた。', 'Built around the Shizuoka Oden Festival on all three days, with places near the venue, specialties a short trip away, a primer, and souvenirs. It is clear about what you cannot get in late February (raw whitebait and fresh sakura shrimp).'),
      go: [['oden', L('おでん', 'Oden')], ['near', L('会場の周り', 'Near the venue')], ['trip', L('名物を食べに', 'Specialties')], ['souvenir', L('おみやげ', 'Souvenirs')]],
    },
    see: {
      head: L('富士山の見える場所、日本平と久能山、三保と清水港', 'Views of Mt. Fuji, Nihondaira and Kunozan, Miho and Shimizu Port'),
      body: L('会場から歩ける県庁21階の展望ロビーから、日本平・久能山の断面図（Fig.3）、三保松原、街なかの美術館まで。', 'From the 21st-floor lobby of the prefectural office, within walking distance, to a section through Nihondaira and Kunozan (Fig.3), Miho no Matsubara, and museums in town.'),
      go: [['fujiview', L('富士山', 'Mt. Fuji')], ['nihondaira', L('日本平', 'Nihondaira')], ['shimizu-miho', L('三保と清水', 'Miho and Shimizu')], ['town', L('街なか', 'In town')]],
    },
    history: {
      head: L('家康の駿府、静岡の名の由来、東海道の6つの宿場', 'Ieyasu\'s Sunpu, the origin of the name Shizuoka, six Tokaido post towns'),
      body: L('駿府城の縄張り図（Fig.4）と年表つき。資料で年号が違うものは併記し、2027年2月に閉鎖・休館しているものも示した。', 'With a layout of Sunpu Castle (Fig.4) and a timeline. Differing years are shown side by side, and closures in February 2027 are flagged.'),
      go: [['timeline', L('年表', 'Timeline')], ['sunpu', L('駿府の城下', 'Castle town')], ['tokaido', L('東海道', 'Tokaido')], ['shimizu', L('清水港', 'Shimizu')]],
    },
    culture: {
      head: L('模型の世界首都、駿河の手しごと、お茶のまち', 'The model capital, Suruga crafts, and a tea town'),
      body: L('プラモデルの町としての静岡（Fig.5）、伝統工芸と体験、茶町、清水のまる子とエスパルス。会期の外にある季節の祭りも。', 'Shizuoka as a plastic-model town (Fig.5), traditional crafts and workshops, the tea quarter, and Maruko and S-Pulse in Shimizu, plus the seasonal festivals outside the conference dates.'),
      go: [['model', L('模型', 'Models')], ['craft', L('手しごと', 'Crafts')], ['tea', L('お茶', 'Tea')], ['shimizu-culture', L('清水', 'Shimizu')]],
    },
    plan: {
      head: L('前日・当日・翌日の違いと、時間別のモデルプラン', 'How the three days differ, and model plans by available time'),
      body: L('昼休みの1時間、カンファレンスのあとのおでんの夜、前日の午後、日曜の半日、帰りの新幹線の前。公式の案内と、筆者の推測を分けて示した。', 'A lunch hour, an oden evening after the conference, the afternoon before, a Sunday half-day, and the hour before your train. Official guidance and the author\'s guesses are kept apart.'),
      go: [['timing', L('3日間の違い', 'The three days')], ['plans', L('モデルプラン', 'Model plans')]],
    },
    access: {
      head: L('東京からひかりで約1時間。北口から歩いて会場へ', 'About an hour from Tokyo by Hikari, then a walk from the north exit'),
      body: L('行き方、会場、静岡駅の北口と南口、電車とバス、2月の天気、もしものとき。', 'Routes, the venue, the north and south exits of Shizuoka Station, trains and buses, February weather, and emergencies.'),
      go: [['route', L('行き方', 'Routes')], ['venue', L('会場', 'Venue')], ['move', L('市内の移動', 'Getting around')], ['weather', L('天気', 'Weather')]],
    },
    about: {
      head: L('このガイドの作り方と、出典の一覧', 'How this guide was made, and its sources'),
      body: L('取得日、確かさの印の見方、食べログと口コミの扱い、図と地図のデータ、すべての出典リンク。', 'The retrieval date, confidence marks, how Tabelog and reviews are treated, figure and map data, and every source link.'),
      go: [['principle', L('作り方', 'Method')], ['tabelog', L('食べログ', 'Tabelog')], ['sources', L('出典', 'Sources')]],
    },
  },
};
