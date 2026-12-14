// 「食べる」ページ: 項目データ（日本語・英語）
// 店・施設は公式サイトなど一次情報で確認。戸隠（筆者の選）だけは食べログの掲載事実と口コミの傾向を使う。
import { L } from '../lib.mjs';
import { CITY, PREF, S } from './src.mjs';

/** 食べログの掲載データ。予算は「口コミ集計」の区分で、価格の保証ではない */
const T = (id, score, n, lunch, dinner) => ({ id, score, n, lunch, dinner });

const VS = (p, ja = '静岡市観光公式サイト', en = 'Shizuoka City tourism site') => S(ja, en, `https://www.visit-shizuoka.com${p}`);
const MAFF = (n, ja, en) => S(`農林水産省 うちの郷土料理「${ja}」`, `MAFF regional cuisine: ${en}`, `https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/${n}_shizuoka.html`);
const ODEN = S('静岡おでん祭 公式', 'Shizuoka Oden Festival (official)', 'https://odenfair.com/');
const OCHA = (p, ja, en) => S(ja, en, `https://www.ochanomachi-shizuokashi.jp${p}`);

export const eat = {
  title: L('食べる', 'Eat'),
  h1: L('おでんの週末に、静岡で食べる', 'Eating in Shizuoka on an oden weekend'),
  lead: L(
    '2027年2月26日（金）から28日（日）まで、会場から歩いて数分の青葉シンボルロードで「静岡おでん祭2027」が開かれる。カンファレンスの週末は、ちょうど静岡おでんの週末になる。この章では、おでん、会場と駅の周りの店、少し足をのばして食べる名物、名物の基本、おみやげの順に案内する。2月下旬は生しらすが禁漁期間で、桜えびも漁期の外。そのかわり、久能の石垣いちごが旬を迎える。',
    'From Fri 26 to Sun 28 February 2027, the Shizuoka Oden Festival 2027 runs on the Aoba Symbol Road, a few minutes\' walk from the venue, so the conference weekend is also an oden weekend. This sheet covers oden, places around the venue and the station, local specialties a short trip away, a primer on those specialties, and souvenirs. In late February, raw whitebait is in its closed season and sakura shrimp is out of season, but the stone-wall strawberries of Kuno are at their best.',
  ),
  pickNote: L(
    '「筆者の選」は、筆者が静岡に来ると必ず寄る店。ほかの店・施設は、公式サイトや市・県・国の公式ページで確かめられたものだけを載せた。「初めてなら」の料理は、公式の紹介にある料理からの提案。',
    '"Author\'s pick" marks the place the author always visits when in Shizuoka. Everything else was checked against official sites or city, prefectural, or national government pages. The "For a first visit" dishes are suggestions taken from official descriptions.',
  ),
  fig: {
    no: 2,
    caption: L(
      '静岡おでんの模式図。農林水産省と静岡おでん祭公式の説明（具はすべて串に刺す、牛すじでだしをとった黒いつゆで煮る、食べるときに青のりとだし粉をかける）を図にした。具の種類と形は店によって違う。',
      'A schematic of Shizuoka oden, drawn from the descriptions by MAFF and the Shizuoka Oden Festival: everything is skewered, simmered in a dark broth made with beef tendon, and dusted with aonori and dashi powder when served. Ingredients and shapes differ by shop.',
    ),
    copy: {
      title: L('Fig.2 静岡おでんの模式図', 'Fig.2 Shizuoka oden (schematic)'),
      desc: L('左に鍋の断面。黒いつゆに串が立ち、黒はんぺんと牛すじが刺さっている。右は皿に取った串で、上からだし粉と青のりをかける。', 'At left, a pot in section: skewers of black hanpen and beef tendon stand in dark broth. At right, a skewer on a plate, dusted from above with dashi powder and aonori.'),
      sprinkle: L('だし粉・青のり', 'dashi powder, aonori'),
    },
    legend: [
      [202, L('串（具はすべて串に刺す）', 'Skewer (everything is skewered)')],
      [204, L('黒はんぺん', 'Black hanpen')],
      [206, L('牛すじ', 'Beef tendon')],
      [208, L('黒いつゆ（牛すじのだし）', 'Dark broth (beef-tendon stock)')],
      [210, L('だし粉と青のり', 'Dashi powder and aonori')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('2月下旬の旬と、先に知っておくこと', 'What is in season in late February, and what to know first'),
      items: [
        L('静岡おでん祭2027は、2月26日（金）16:00〜21:00（一部店舗を除く）、27日（土）10:00〜21:00、28日（日）10:00〜18:00。会場は葵区役所前の青葉シンボルロードで、駐車場はない（2026年12月時点の公式発表）。', 'Shizuoka Oden Festival 2027: Fri 26 February 16:00–21:00 (some stalls excepted), Sat 27 10:00–21:00, Sun 28 10:00–18:00, on the Aoba Symbol Road in front of the Aoi Ward Office. No parking (official announcement as of December 2026).'),
        L('生しらすは食べられない時期。静岡市の公式ページは、しらすの禁漁期間を1月15日〜3月20日としている。釜揚げやゆでしらすは別に扱われる。', 'Raw whitebait is not available: the city gives the closed season as 15 January to 20 March. Boiled whitebait is a separate matter.'),
        L('桜えびの漁期は、春漁が3月中旬〜6月初旬、秋漁が10月下旬〜12月下旬（由比港漁協）。2月は漁がなく、冷凍・釜揚げ・素干しやかき揚げで味わう。', 'Sakura shrimp are fished from mid-March to early June and from late October to late December (Yui Port fishery cooperative). There is no catch in February; eat them frozen, boiled, sun-dried, or as kakiage fritters.'),
        L('久能の石垣いちごは、いちご狩りが例年12月頃〜5月頃で、1〜2月がおいしい時期とされる（静岡市）。', 'The stone-wall strawberries of Kuno are picked from about December to May, and the city says January and February are the tastiest months.'),
        L('日曜休みの店が多い。2月28日（日）は、三河屋や青葉横丁の多くの店が閉まる見込み。おでんを店で食べるなら、金曜か土曜の夜が確実。', 'Many places close on Sundays. On Sun 28 February, Mikawaya and many shops in Aoba Yokocho are expected to be closed, so Friday or Saturday night is the safe bet for oden at a shop.'),
      ],
      src: [ODEN, CITY('/s2473/s005021.html', '静岡市 しらすの禁漁期間', 'Shizuoka City: whitebait closed season'), S('由比港漁協 桜えび', 'Yui Port fishery cooperative: sakura shrimp', 'https://www.yuikou.jp/sachi/sakuraebi/'), CITY('/s5984/s005520.html', '静岡市 久能いちご海岸通り', 'Shizuoka City: Kuno Ichigo Kaigan-dori')],
    },
  ],
  groups: [
    {
      id: 'oden',
      title: L('静岡おでん', 'Shizuoka oden'),
      lead: L('黒いつゆ、串、青のりとだし粉。会場から歩ける範囲に、祭りの会場と、おでん屋の集まる横丁がある。', 'Dark broth, skewers, aonori and dashi powder. Within walking distance of the venue are the festival grounds and an alley of oden bars.'),
      items: [
        {
          id: 'odenfair', reach: 'walk', ll: [34.97507, 138.38371], sched: {}, conf: 'ok',
          name: L('静岡おでん祭2027', 'Shizuoka Oden Festival 2027'), kana: 'しずおかおでんまつり',
          body: L('静岡おでんの会や静岡商工会議所などでつくる実行委員会が主催する祭り。会期がカンファレンスの前日から翌日までの3日間と重なる。静岡おでんの店が集まり、屋外で食べ比べができる。', 'A festival run by a committee including the Shizuoka Oden Association and the Shizuoka Chamber of Commerce. Its three days line up exactly with the day before, the day of, and the day after the conference, and oden shops gather outdoors so you can taste several.'),
          facts: [
            [L('会期', 'Dates'), L('2/26（金）16:00〜21:00（一部店舗を除く）、2/27（土）10:00〜21:00、2/28（日）10:00〜18:00', 'Fri 26 Feb 16:00–21:00 (some stalls excepted), Sat 27 10:00–21:00, Sun 28 10:00–18:00')],
            [L('場所', 'Location'), L('葵区役所前の青葉シンボルロード。JR静岡駅から徒歩約10分、新静岡駅から徒歩約7分（公式）。駐車場なし', 'Aoba Symbol Road in front of the Aoi Ward Office; about 10 min on foot from JR Shizuoka Station and 7 min from Shin-Shizuoka (official). No parking')],
            [L('注意', 'Note'), L('2026年12月時点の発表。出店や時間は変わることがある。', 'As announced in December 2026; stalls and hours may change.')],
          ],
          src: [ODEN],
        },
        {
          id: 'aoba', reach: 'walk', ll: [34.97175, 138.38128], sched: { closed: [0], maybe: true }, conf: 'check',
          name: L('青葉おでん街（青葉横丁）', 'Aoba Oden Street (Aoba Yokocho)'), kana: 'あおばよこちょう',
          body: L('市の観光公式サイトが静岡おでんの名所として紹介する横丁。小さなおでん屋が並ぶ。営業時間と定休日は店ごとに違う。', 'An alley the city tourism site introduces as a landmark of Shizuoka oden, lined with small oden bars. Hours and closing days differ by shop.'),
          facts: [
            [L('時間', 'Hours'), L('17:00ごろから、日曜休みの店が多い（市の東海道ガイドの記載。店により異なる）', 'From about 17:00; many shops close on Sundays (per the city\'s Tokaido guide; varies by shop)')],
            [L('行き方', 'Getting there'), L('JR静岡駅から徒歩約15分（市観光サイト）。葵区常磐町', 'About 15 min on foot from JR Shizuoka Station (city tourism site). Tokiwa-cho, Aoi-ku')],
          ],
          src: [VS('/spot/detail_463.html'), S('静岡市 東海道ガイド 青葉横丁', 'Shizuoka City Tokaido guide: Aoba Yokocho', 'https://shizuoka.tokaido-guide.jp/location/51?locale=ja')],
        },
        {
          id: 'mikawaya', reach: 'walk', ll: [34.9723, 138.38184], sched: { closed: [0] }, conf: 'check',
          name: L('三河屋', 'Mikawaya'), kana: 'みかわや',
          body: L('青葉横丁の中にある、昭和23年創業の静岡おでんの店。おでんのほか、炭火焼やフライ（れんこん、黒はんぺん）がある。13席で、店内は禁煙。', 'A Shizuoka oden shop founded in 1948, inside Aoba Yokocho. Besides oden it serves charcoal-grilled dishes and fries such as lotus root and black hanpen. Thirteen seats, no smoking.'),
          facts: [
            [L('時間', 'Hours'), L('17:00〜22:00。日曜休み（日・月の連休がある月もある）', '17:00–22:00; closed Sundays (some months also close the following Monday)')],
            [L('入店', 'Seating'), L('17:00・18:45・20:20の入れ替え制で、原則予約不可。小学生以下は入店できない', 'Three seatings at 17:00, 18:45, and 20:20; generally no reservations. No children of elementary-school age or younger')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口・新静岡駅から徒歩10分（公式）。葵区常磐町1-8-7、TEL 054-253-3836', '10 min on foot from JR Shizuoka north exit or Shin-Shizuoka (official). Tokiwa-cho 1-8-7, +81-54-253-3836')],
            [L('2027年2月', 'February 2027'), L('28日（日）は休み。2月の営業カレンダーは公式サイトで確認する。', 'Closed Sunday the 28th. Check the February calendar on the official site.')],
          ],
          first: L('黒はんぺんのフライと、おでんの盛り合わせ。', 'Black hanpen fry and a plate of oden.'),
          src: [S('三河屋 公式', 'Mikawaya (official)', 'http://www.oden-mikawaya.com/'), VS('/spot/detail_52.html')],
        },
        {
          id: 'ogawa', reach: 'town', ll: [34.97907, 138.37796], sched: { unknown: true }, conf: 'check',
          name: L('おでん おがわ', 'Oden Ogawa'), kana: 'おでん おがわ',
          body: L('駄菓子屋のような店構えでおでんを出す店。静岡おでんは大正時代に駄菓子屋で売られていたのが始まりとされ、その形を今に伝える（市観光サイトの紹介）。', 'An oden shop in the style of an old sweet shop. Shizuoka oden is said to have begun in sweet shops in the Taisho era, and this shop keeps that form (city tourism site).'),
          facts: [
            [L('時間', 'Hours'), L('ネタがなくなり次第終了。定休日は公式に記載がない', 'Until the oden runs out. No closing day is listed officially')],
            [L('場所', 'Location'), L('葵区馬場町38、TEL 054-252-2548。浅間神社の方面', 'Baba-cho 38, Aoi-ku, +81-54-252-2548, toward Sengen Shrine')],
          ],
          src: [VS('/spot/detail_58.html'), MAFF('36_16', '静岡おでん', 'Shizuoka oden')],
        },
      ],
    },
    {
      id: 'near',
      title: L('会場と駅の周り', 'Around the venue and the station'),
      lead: L('昼休みや懇親会の前後に寄れる範囲。会場は新静岡駅の隣で、JR静岡駅の北口側にある。', 'Places you can reach at lunch or around the party. The venue is next to Shin-Shizuoka Station, on the north side of JR Shizuoka Station.'),
      items: [
        {
          id: 'togakushi', reach: 'walk', ll: [34.97426, 138.38217], sched: { unknown: true }, conf: 'check', pick: true,
          name: L('戸隠（呉服町）', 'Togakushi (Gofukucho)'), kana: 'とがくし',
          body: L('静岡伊勢丹の近く、呉服町通りから一本入った路地にある、そばとうどんの店。筆者が静岡に来ると必ず寄る。会場から歩いて行ける。', 'A soba and udon shop in a lane one street off Gofukucho-dori, near Shizuoka Isetan. The author never visits Shizuoka without stopping here, and it is a walk from the venue.'),
          facts: [
            [L('場所', 'Location'), L('葵区呉服町2-2-19、TEL 054-255-6750（食べログの掲載）。食べログの表記は「伊勢丹のそば」', 'Gofukucho 2-2-19, Aoi-ku, +81-54-255-6750 (per Tabelog), described there as "near Isetan"')],
            [L('時間', 'Hours'), L('食べログに営業時間と定休日の掲載がない。行く前に電話で確かめる', 'Tabelog lists no hours or closing day; call before you go')],
            [L('支払い', 'Payment'), L('カード・電子マネーは不可、QRコード決済は可（食べログの掲載）。全席禁煙', 'No cards or e-money; QR-code payments accepted (per Tabelog). No smoking')],
            [L('見分け方', 'Which one'), L('市内には「戸隠」を名乗るそば屋がほかにもあると口コミにある。住所で確かめる', 'Reviews mention other soba shops in town with the same name; go by the address')],
          ],
          tb: T('22006545', '3.28', 41, '1,000～1,999', null),
          voice: L('大根おろしと薬味をのせた冷たいそば「磯おろし」と、その天ぷらのせ・梅・なめこ・納豆などの変化形を頼む人が多い。席は多くなく、昼どきは満席や相席になることがあり、14時過ぎは空いていたという声がある。出てくるのが早いという声もある。', 'Most people order the cold "iso-oroshi" soba topped with grated daikon and condiments, or its variations with tempura, pickled plum, nameko, or natto. Seats are few; at lunchtime it can be full or shared, and some found it quiet after 14:00. Several mention quick service.'),
        },
        {
          id: 'cenova', reach: 'walk', ll: [34.9755, 138.3869], sched: {}, conf: 'ok',
          name: L('新静岡セノバ（レストラン）', 'Shin-Shizuoka CENOVA (restaurants)'), kana: 'しんしずおかせのば',
          body: L('静鉄の新静岡駅に直結する商業施設で、会場のすぐ隣。昼休みが短いときに使いやすい。5階にレストランが集まる。', 'A shopping complex directly connected to Shizuoka Railway\'s Shin-Shizuoka Station, right next to the venue. Handy when the lunch break is short. Restaurants are on the 5th floor.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜20:00（一部店舗を除く）。5階のレストランはおおむね11:00〜21:00または22:00', '10:00–20:00 (some shops excepted); 5th-floor restaurants roughly 11:00–21:00 or 22:00')],
            [L('場所', 'Location'), L('葵区鷹匠1-1-1', 'Takajo 1-1-1, Aoi-ku')],
          ],
          src: [S('新静岡セノバ レストラン一覧', 'Shin-Shizuoka CENOVA restaurant list', 'https://www.cenova.jp/shop/gourmet/shoplist02.jsp')],
        },
        {
          id: 'issa', reach: 'walk', ll: [34.97235, 138.38814], sched: { closed: [3] }, conf: 'ok',
          name: L('しずチカ茶店「一茶」', 'Shizu-Chika tea shop Issa'), kana: 'しずちかちゃみせ いっさ',
          body: L('JR静岡駅北口の地下広場にある、静岡茶商工業協同組合の茶店。多くの銘柄から選んだ静岡茶を、その場で淹れてもらって飲める。持ち帰りの緑茶割りもある。', 'A tea stand run by the Shizuoka tea merchants\' cooperative in the underground plaza at the JR Shizuoka north exit. Choose from dozens of Shizuoka teas and have one brewed on the spot. Takeaway green-tea highballs are also sold.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜19:00（LO 18:30）。水曜休み（祝日の場合は翌営業日）、年末年始休み', '10:00–19:00 (last order 18:30); closed Wednesdays (next business day if a holiday) and over New Year')],
            [L('場所', 'Location'), L('北口地下道から約1分。葵区黒金町49-1、TEL 054-253-0030', 'About 1 min from the north-exit underpass. Kurogane-cho 49-1, +81-54-253-0030')],
          ],
          first: L('茶葉を選んで、その場で淹れた一杯。', 'A cup brewed from the leaf you choose.'),
          src: [VS('/spot/detail_310.html'), OCHA('/recommend/8004.html', 'お茶のまち静岡市 一茶', 'Ochanomachi Shizuoka: Issa')],
        },
        {
          id: 'kimikura', reach: 'walk', ll: [34.9721, 138.3884], sched: {}, conf: 'ok',
          name: L('日本茶きみくら茶寮 ASTY静岡店', 'Kimikura Saryo, ASTY Shizuoka'), kana: 'にほんちゃきみくらさりょう',
          body: L('静岡駅の駅ビルASTY静岡にある日本茶のカフェ。静岡抹茶のパフェや、お茶を使った御膳がある。25席。', 'A Japanese-tea cafe in the ASTY Shizuoka station building, with Shizuoka matcha parfaits and tea-themed set meals. Twenty-five seats.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜21:00（LO 20:15）。休みは施設に準じる', '10:00–21:00 (last order 20:15); closes with the building')],
            [L('場所', 'Location'), L('ASTY静岡（葵区黒金町47）、TEL 054-266-7750', 'ASTY Shizuoka (Kurogane-cho 47), +81-54-266-7750')],
          ],
          src: [OCHA('/recommend/18285.html', 'お茶のまち静岡市 きみくら茶寮', 'Ochanomachi Shizuoka: Kimikura Saryo'), S('きみくら 公式', 'Kimikura (official)', 'https://kimikura.jp/')],
        },
        {
          id: 'kinzaburo', reach: 'town', ll: [34.97836, 138.37401], sched: { closed: [3] }, conf: 'ok',
          name: L('茶町KINZABURO', 'Chamachi KINZABURO'), kana: 'ちゃまち きんざぶろう',
          body: L('製茶問屋の集まる茶町にある、お茶の店とカフェ。11種のお茶と菓子でブレンドティーをつくる体験ができ、英語での対応もできる。', 'A tea shop and cafe in Chamachi, the district of tea wholesalers. You can blend your own tea from eleven teas, with sweets, and staff can help in English.'),
          facts: [
            [L('時間', 'Hours'), L('平日・土曜9:30〜18:00（2階カフェは17:00まで）、日祝10:00〜17:00。水曜休み', 'Weekdays and Saturdays 9:30–18:00 (2F cafe to 17:00), Sundays and holidays 10:00–17:00; closed Wednesdays')],
            [L('場所', 'Location'), L('JR静岡駅から徒歩約20分（約2 km、公式）。葵区土太夫町27、TEL 054-252-2476。体験の予約は平日に電話で', 'About 20 min (about 2 km) on foot from JR Shizuoka (official). Dodayu-cho 27, +81-54-252-2476. Book the blending experience by phone on weekdays')],
          ],
          src: [VS('/spot/detail_402.html'), OCHA('/efforts/teaseller/', 'お茶のまち静岡市 茶商', 'Ochanomachi Shizuoka: tea merchants')],
        },
        {
          id: 'hitoyado', reach: 'town', ll: [34.97227, 138.37869], sched: { unknown: true }, conf: 'check',
          name: L('静岡醸造 人宿タップルーム', 'Shizuoka Brewing Hitoyado Taproom'), kana: 'しずおかじょうぞう ひとやど',
          body: L('静岡市内で醸造するクラフトビールを、醸造所の直営で出す店。ケバブや静岡産のつまみがあり、持ち帰りもできる。懇親会の前後に寄れる距離。', 'A taproom run by a brewery in Shizuoka city, pouring its own craft beer, with kebabs and local snacks; takeaway is available. Close enough for before or after the party.'),
          facts: [
            [L('時間', 'Hours'), L('公式ページで営業時間と定休日を確認できなかった。行く前に確かめる', 'We could not confirm hours or closing days on an official page; check before you go')],
            [L('場所', 'Location'), L('JR静岡駅北口から徒歩約20分（市観光サイト）。葵区人宿町2-3-2 人宿町マート1階', 'About 20 min on foot from JR Shizuoka north exit (city tourism site). Hitoyado-cho 2-3-2, Hitoyado-cho Mart 1F')],
          ],
          src: [VS('/spot/detail_457.html'), S('静岡醸造 公式', 'Shizuoka Brewing (official)', 'https://shizuokabrewing.com/3')],
        },
      ],
    },
    {
      id: 'trip',
      title: L('名物を食べに出かける', 'Specialties worth a short trip'),
      lead: L('日曜や前日に、電車やバスで出かけて食べるもの。丸子のとろろ汁、清水のまぐろ、久能のいちご、由比の桜えび。', 'For Sunday or the day before: grated yam soup at Mariko, tuna at Shimizu, strawberries at Kuno, sakura shrimp at Yui.'),
      items: [
        {
          id: 'chojiya', reach: 'bus', ll: [34.95037, 138.33816], sched: { closed: [4] }, conf: 'ok',
          name: L('丁子屋（丸子）', 'Chojiya (Mariko)'), kana: 'ちょうじや',
          body: L('東海道の丸子宿で、慶長元年（1596）創業のとろろ汁の店。自然薯をすりおろし、だしと味噌でのばして麦飯にかける。広重の「東海道五十三次 丸子」にも描かれた名物で、歴史の章の丸子宿とあわせて訪ねたい。', 'A grated-yam soup restaurant at Mariko on the Tokaido, founded in 1596. Wild yam is grated, thinned with stock and miso, and poured over barley rice. The dish appears in Hiroshige\'s print of Mariko; pair it with the post town on the History sheet.'),
          facts: [
            [L('時間', 'Hours'), L('平日11:00〜14:00。土日祝11:00〜15:00（LO）と16:30〜19:00（LO）。木曜休み（月末の週は水・木連休）', 'Weekdays 11:00–14:00; weekends and holidays 11:00–15:00 (LO) and 16:30–19:00 (LO). Closed Thursdays (Wednesday and Thursday in the last week of the month)')],
            [L('行き方', 'Getting there'), L('JR静岡駅からバスで「丸子橋入口」下車、徒歩1分（公式）。受付はタブレットで、予約は原則不可', 'Bus from JR Shizuoka to Marikobashi-iriguchi, then 1 min on foot (official). Tablet check-in; generally no reservations')],
            [L('2027年2月', 'February 2027'), L('26日（金）は平日の時間、27日・28日は土日の時間。2月のカレンダーは公式で確認する。', 'Friday the 26th follows weekday hours; the 27th and 28th follow weekend hours. Check the February calendar officially.')],
          ],
          first: L('とろろ汁と麦飯。', 'Tororo-jiru with barley rice.'),
          src: [S('丁子屋 公式', 'Chojiya (official)', 'https://chojiya.info/'), MAFF('36_4', 'とろろ汁', 'tororo-jiru'), VS('/spot/detail_65.html')],
        },
        {
          id: 'ishibeya', reach: 'bus', ll: [34.96266, 138.37019], sched: { unknown: true }, conf: 'check',
          name: L('石部屋（安倍川もち）', 'Ishibeya (Abekawa mochi)'), kana: 'いしべや',
          body: L('安倍川橋のたもとで安倍川もちを出す店。きな粉とこし餡のもちを、その場で食べられる。安倍川もちは、家康が献上されたきな粉もちを「金粉餅」と名づけたのが始まりとされる（市観光サイト）。', 'A shop at the foot of the Abekawa Bridge serving Abekawa mochi, rice cakes with soybean flour or sweet bean paste, to eat on the spot. The name is said to begin with Ieyasu calling a soybean-flour mochi presented to him "gold-dust mochi" (city tourism site).'),
          facts: [
            [L('時間', 'Hours'), L('昼から営業し、日曜も営業。通常の定休日は公式で確認できなかった（祝日の場合は前日休み、の記載のみ）', 'Open from lunchtime, including Sundays. We could not confirm the regular closing day (only "the day before, if a holiday")')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口から静鉄バス手越方面で「安倍川橋」下車、徒歩2分（市観光サイト）。葵区弥勒2-5-24、TEL 054-252-5698', 'Shizutetsu bus toward Tegoshi from JR Shizuoka north exit to Abekawabashi, then 2 min on foot (city tourism site). Miroku 2-5-24, +81-54-252-5698')],
          ],
          src: [VS('/spot/detail_59.html'), VS('/feature/detail_54.html')],
        },
        {
          id: 'sawayaka', reach: 'bus', ll: [34.98449, 138.40926], sched: { closed: [4] }, conf: 'ok',
          name: L('炭焼きレストランさわやか マークイズ静岡店', 'Sawayaka charcoal-grill restaurant, MARK IS Shizuoka'), kana: 'さわやか',
          body: L('静岡県内だけにあるハンバーグの店で、炭焼きの「げんこつハンバーグ」が名物。県外では販売していない。会場から最も近い店はマークイズ静岡の3階で、歩いて行く距離ではない。', 'A hamburg-steak chain found only in Shizuoka Prefecture, known for its charcoal-grilled "genkotsu" (fist-sized) hamburg. It is not sold outside the prefecture. The closest branch to the venue is on the 3rd floor of MARK IS Shizuoka, not walking distance.'),
          facts: [
            [L('時間', 'Hours'), L('10:30〜21:00（LO 20:00）、受付は10:00から。木曜休み（祝日・繁忙日は営業）', '10:30–21:00 (last order 20:00), check-in from 10:00; closed Thursdays (open on holidays and busy days)')],
            [L('待ち方', 'Waiting'), L('予約はできない。整理券をLINEかスマホ（位置情報が必要、15 km以内）か店頭で取る。待ち時間は公式サイトで見られる', 'No reservations. Get a queue ticket by LINE or phone (location on, within 15 km) or at the shop. Wait times are on the official site')],
            [L('場所', 'Location'), L('葵区柚木1026 マークイズ静岡3階（JR東静岡駅の近く）', 'MARK IS Shizuoka 3F, Yunoki 1026, Aoi-ku (near JR Higashi-Shizuoka Station)')],
          ],
          first: L('げんこつハンバーグ。', 'The genkotsu hamburg.'),
          src: [S('さわやか マークイズ静岡店', 'Sawayaka MARK IS Shizuoka', 'https://www.genkotsu-hb.com/shop/detail/243'), S('さわやか よくある質問', 'Sawayaka FAQ', 'https://www.genkotsu-hb.com/faq/')],
        },
        {
          id: 'kashinoichi', reach: 'bus', ll: [35.02145, 138.49069], sched: { closed: [3] }, conf: 'ok',
          name: L('清水魚市場 河岸の市', 'Shimizu Fish Market Kashi-no-Ichi'), kana: 'かしのいち',
          body: L('清水港の魚市場に並ぶ施設で、まぐろ料理の店が入る「まぐろ館」と、鮮魚や干物を売る「いちば館」がある。清水港は冷凍まぐろの取扱量が日本一とされる（国土交通省）。', 'Next to the Shimizu fish market: Maguro-kan, with tuna restaurants, and Ichiba-kan, selling fresh and dried fish. Shimizu Port is described as handling the most frozen tuna in Japan (MLIT).'),
          facts: [
            [L('時間', 'Hours'), L('いちば館9:30〜17:30、水曜休み（一部の飲食店を除く）。まぐろ館は店ごとに違う', 'Ichiba-kan 9:30–17:30, closed Wednesdays (some restaurants excepted); Maguro-kan hours vary by shop')],
            [L('行き方', 'Getting there'), L('JR清水駅東口から徒歩1〜3分。清水区島崎町149、TEL 054-355-3575', '1–3 min on foot from JR Shimizu Station east exit. Shimazaki-cho 149, Shimizu-ku, +81-54-355-3575')],
          ],
          first: L('まぐろ館でまぐろの丼。', 'A tuna rice bowl at Maguro-kan.'),
          src: [S('河岸の市 公式', 'Kashi-no-Ichi (official)', 'https://kashinoichi.com/about/'), S('清水魚市場 うおかん', 'Shimizu fish market (Uokan)', 'https://www.shimizu-uokan.com/info.html'), S('国土交通省 みなとオアシス まぐろのまち清水', 'MLIT: Minato Oasis Shimizu', 'https://www.mlit.go.jp/report/press/port04_hh_000207.html')],
        },
        {
          id: 'donburi', reach: 'bus', ll: [34.92499, 138.3679], sched: { closed: [4], maybe: true }, conf: 'check',
          name: L('用宗 どんぶりハウス', 'Donburi House, Mochimune'), kana: 'もちむね どんぶりはうす',
          body: L('用宗漁港にある、しらす丼の店。生しらす丼は船が出た日だけで、禁漁期間（1月15日〜3月20日）は出ない。釜揚げしらす丼やまぐろ丼がある。', 'A whitebait-bowl shop at Mochimune fishing port. Raw whitebait bowls are served only on days the boats go out, and not during the closed season (15 January to 20 March); boiled whitebait and tuna bowls are on the menu.'),
          facts: [
            [L('時間', 'Hours'), L('11:00〜14:00。雨の日と、禁漁期間中の木曜は休み。臨時休業あり', '11:00–14:00; closed on rainy days and on Thursdays during the closed season; occasional closures')],
            [L('行き方', 'Getting there'), L('JR用宗駅から徒歩10分。駿河区用宗2-18-1、TEL 054-256-6077', '10 min on foot from JR Mochimune Station. Mochimune 2-18-1, Suruga-ku, +81-54-256-6077')],
            [L('2027年2月', 'February 2027'), L('禁漁期間中なので生しらす丼はない。何を出すかは行く前に確かめる。', 'It is the closed season, so no raw whitebait. Check what is being served before you go.')],
          ],
          src: [PREF('/sangyoshigoto/suisan/suisangyo/uocching/1003397/1043926/1028099.html', '静岡県 うおっちんぐ 用宗', 'Shizuoka Prefecture: Mochimune')],
        },
        {
          id: 'wcb', reach: 'bus', ll: [34.92208, 138.36736], sched: { maybe: true }, conf: 'check',
          name: L('West Coast Brewing 用宗タップルーム', 'West Coast Brewing, Mochimune Taproom'), kana: 'うえすとこーすとぶるーいんぐ',
          body: L('用宗にある醸造所のタップルーム。最大16のタップがあり、朝から夜まで通しで開いている。宿泊していなくても利用できる。', 'A brewery taproom in Mochimune with up to 16 taps, open all day from morning to night. You do not need to be a hotel guest.'),
          facts: [
            [L('時間', 'Hours'), L('8:00〜22:00（LO 21:00）。不定休。食べ物の持ち込みは不可', '8:00–22:00 (last order 21:00); irregular closures. No outside food')],
            [L('行き方', 'Getting there'), L('JR用宗駅から徒歩約10〜12分。駿河区用宗2-26-1、TEL 054-270-3083', 'About 10–12 min on foot from JR Mochimune Station. Mochimune 2-26-1, Suruga-ku, +81-54-270-3083')],
          ],
          src: [S('West Coast Brewing 用宗', 'West Coast Brewing Mochimune', 'https://www.westcoastbrewing.jp/location/mochimune-taproom/'), VS('/spot/detail_450.html')],
        },
        {
          id: 'shizumae', reach: 'far', sched: { closed: [3] }, conf: 'check',
          name: L('由比漁港 しずまえ食堂', 'Shizumae Shokudo, Yui fishing port'), kana: 'しずまえしょくどう',
          body: L('由比港の食堂で、桜えびのかき揚げ丼や海鮮丼を出す。2026年6月に閉店した「浜のかきあげや」のあとを受けて、2026年10月に開いた。', 'A canteen at Yui port serving sakura-shrimp kakiage bowls and seafood bowls. It opened in October 2026, succeeding Hama no Kakiageya, which closed in June 2026.'),
          facts: [
            [L('時間', 'Hours'), L('漁期外（1〜3月）は11:00〜19:00、水曜休み。営業時間を変更するというお知らせもあるので、2月の時間は公式で確かめる', 'Off-season (January–March) 11:00–19:00, closed Wednesdays. The shop has announced hour changes, so check February hours officially')],
            [L('行き方', 'Getting there'), L('JR由比駅から歩く。店の前は駐車禁止で、由比港の駐車場を使う。清水区由比今宿字浜1127、TEL 054-903-9362', 'Walk from JR Yui Station. No parking in front; use the Yui port car park. Yui-Imajuku, Shimizu-ku, +81-54-903-9362')],
            [L('2027年2月', 'February 2027'), L('桜えびの漁期外。生の桜えびが出るかは要確認。', 'Out of the sakura-shrimp season; whether raw shrimp is served needs checking.')],
          ],
          first: L('桜えびのかき揚げ丼。', 'Sakura-shrimp kakiage bowl.'),
          src: [S('しずまえ食堂 公式', 'Shizumae Shokudo (official)', 'https://www.shizumae-shokudo.com/'), S('由比港漁協 直売所', 'Yui Port cooperative shop', 'https://www.yuikou.jp/chokubai/')],
        },
        {
          id: 'marutoyo', reach: 'far', ll: [34.95854, 138.46428], sched: { maybe: true }, conf: 'check',
          name: L('久能の石垣いちご狩り（まるとよ苺園）', 'Kuno stone-wall strawberry picking (Marutoyo)'), kana: 'くのう いしがきいちご',
          body: L('国道150号沿いの「久能いちご海岸通り」には、石垣でいちごを育てる農園が並ぶ。石垣いちごは明治に、久能山東照宮の宮司から苗を得て始まったとされる（静岡市）。まるとよ苺園は60分のいちご狩りで、当日分のいちごがあれば予約なしでも入れる。', 'Along Route 150, the "Kuno Ichigo Kaigan-dori" is lined with farms growing strawberries on stone walls, a method said to have begun in the Meiji era with seedlings from the chief priest of Kunozan Toshogu (Shizuoka City). Marutoyo offers 60-minute picking and admits walk-ins when there are berries left that day.'),
          facts: [
            [L('時間', 'Hours'), L('11:00〜17:00、不定休。現金のみ。予約は電話 054-237-1877', '11:00–17:00, irregular closures; cash only. Book by phone, +81-54-237-1877')],
            [L('行き方', 'Getting there'), L('静鉄バス石田街道線「安居」から徒歩2分（公式）。駿河区安居485-1', '2 min on foot from the Ago stop on the Shizutetsu Ishida-kaido bus line (official). Ago 485-1, Suruga-ku')],
            [L('料金', 'Price'), L('2026〜27年の料金は未発表。前シーズンの料金表は公式サイトで見られる', 'Prices for 2026–27 are not yet published; last season\'s are on the official site')],
          ],
          src: [S('まるとよ苺園 いちご狩り', 'Marutoyo strawberry picking', 'https://marutoyo-ichigo.com/ichigo-picking/'), CITY('/s5984/s005520.html', '静岡市 久能いちご海岸通り', 'Shizuoka City: Kuno Ichigo Kaigan-dori'), VS('/spot/detail_22.html')],
        },
        {
          id: 'strawberryfield', reach: 'far', ll: [34.96895, 138.48743], sched: { maybe: true }, conf: 'check',
          name: L('ストロベリーフィールド（石垣いちご）', 'Strawberry Field (stone-wall strawberries)'), kana: 'すとろべりーふぃーるど',
          body: L('久能海岸の清水区側にある石垣いちごの農園で、時間制限のない食べ放題。農園カフェもある。完全予約制ではないが、事前の予約をすすめている。', 'A stone-wall strawberry farm on the Shimizu side of the Kuno coast, with all-you-can-eat picking and no time limit, plus a farm cafe. Reservations are not required but recommended.'),
          facts: [
            [L('時間', 'Hours'), L('9:30〜16:00（最終受付15:00）', '9:30–16:00 (last entry 15:00)')],
            [L('行き方', 'Getting there'), L('JR清水駅からバス約25分、徒歩1分（公式）。清水区増259', 'About 25 min by bus from JR Shimizu Station, then 1 min on foot (official). Masu 259, Shimizu-ku')],
          ],
          src: [S('ストロベリーフィールド 公式', 'Strawberry Field (official)', 'https://strawberryfield-ishigaki.com/')],
        },
      ],
    },
    {
      id: 'basics',
      title: L('名物の基本', 'A primer on the specialties'),
      lead: L('店を選ぶ前に知っておくと楽しい、静岡市の名物。2月下旬に食べられるかどうかも書いた。', 'Shizuoka specialties worth knowing before you choose a place, with a note on whether each is available in late February.'),
      items: [
        {
          id: 'oden-basics', conf: 'ok',
          name: L('静岡おでん', 'Shizuoka oden'), kana: 'しずおかおでん',
          body: L('具をすべて串に刺し、色の黒いだし汁で煮込み、青のりとだし粉をかけて食べる静岡市の郷土料理（農林水産省）。大正時代に駄菓子屋で売られたのが始まりで、戦後に牛すじや豚もつを使うようになり、市の中心街におでん街ができた。', 'A Shizuoka city dish: everything on skewers, simmered in dark broth, eaten with aonori and dashi powder (MAFF). It began in Taisho-era sweet shops; after the war, beef tendon and pork offal came into use and oden streets grew in the city center.'),
          facts: [[L('2月下旬', 'Late February'), L('冬が主役の季節。おでん祭も開かれる。', 'Peak season, with the festival on.')]],
          src: [MAFF('36_16', '静岡おでん', 'Shizuoka oden'), ODEN, VS('/feature/detail_33.html')],
        },
        {
          id: 'hanpen', conf: 'ok',
          name: L('黒はんぺん', 'Black hanpen'), kana: 'くろはんぺん',
          body: L('サバやイワシなどを骨や皮ごとすり身にした、灰色で半円形のはんぺん。焼津の特産だが、県内のほぼ全域で食べられている。おでんの具にも、フライにもする（農林水産省）。', 'A grey, half-moon fish cake of mackerel, sardine, and similar fish ground with bones and skin. A Yaizu specialty eaten almost everywhere in the prefecture, in oden or fried (MAFF).'),
          src: [MAFF('36_1', '黒はんぺんフライ', 'black hanpen fry'), ODEN],
        },
        {
          id: 'abekawa', conf: 'ok',
          name: L('安倍川もち', 'Abekawa mochi'), kana: 'あべかわもち',
          body: L('きな粉や小豆餡をまぶしたもち。家康の命名とする説と、安倍川の茶屋の名物だったとする説の両方を農林水産省が紹介している。安倍川橋のたもとに今も店が並ぶ。', 'Rice cakes coated with soybean flour or sweet bean paste. MAFF gives both the story that Ieyasu named it and the story that it was a teahouse specialty by the Abe River. Shops still stand at the foot of the Abekawa Bridge.'),
          src: [MAFF('36_18', '安倍川もち', 'Abekawa mochi'), VS('/feature/detail_54.html')],
        },
        {
          id: 'tororo', conf: 'ok',
          name: L('とろろ汁', 'Tororo-jiru'), kana: 'とろろじる',
          body: L('自然薯をすりおろし、だしと味噌でのばして麦飯にかける、丸子宿の名物。芭蕉の句「梅若菜 丸子の宿の とろろ汁」や、『東海道中膝栗毛』にも出てくる（農林水産省）。', 'Wild yam grated and thinned with stock and miso, poured over barley rice: the specialty of the Mariko post town. It appears in Basho\'s haiku "plum blossoms, young greens, and tororo-jiru at the Mariko inn" and in Tokaido Hizakurige (MAFF).'),
          facts: [[L('2月下旬', 'Late February'), L('冬に食べられる料理。店ごとの提供は要確認。', 'A winter dish; check availability by shop.')]],
          src: [MAFF('36_4', 'とろろ汁', 'tororo-jiru')],
        },
        {
          id: 'tea', conf: 'ok',
          name: L('静岡茶と緑茶割り', 'Shizuoka tea and green-tea highballs'), kana: 'しずおかちゃ',
          body: L('静岡県の茶の栽培面積（令和7年）と荒茶の産出額（令和6年）は全国1位（静岡県）。生産量では1位ではない点に注意。静岡茶の始まりは安倍川中流の足久保で、茶祖は聖一国師とされる（静岡市）。焼酎の静岡茶割りは、静岡では「静岡割り」とも呼ばれる（市観光サイト）。', 'Shizuoka Prefecture ranks first in Japan for tea acreage (2025) and the value of crude tea output (2024), though not for output volume. Shizuoka tea traces back to Ashikubo on the middle Abe River, with the priest Shoichi Kokushi as its founder (Shizuoka City). Shochu mixed with Shizuoka green tea is locally called a "Shizuoka-wari" (city tourism site).'),
          src: [PREF('/kensei/information/myshizuoka/1002256/1040939/1011293.html', '静岡県 日本一のお茶', 'Shizuoka Prefecture: tea'), OCHA('/efforts/productionarea/', 'お茶のまち静岡市 産地', 'Ochanomachi Shizuoka: production areas'), VS('/feature/detail_33.html')],
        },
        {
          id: 'wasabi', conf: 'ok',
          name: L('わさびとわさび漬け', 'Wasabi and wasabi-zuke'), kana: 'わさび',
          body: L('静岡市は、葵区有東木をわさび栽培発祥の地としている。わさび漬けは、明治22年の静岡駅開業とともに駅で売られ始めた（農林水産省）。駅の近くで買える。', 'The city calls Utogi in Aoi-ku the birthplace of wasabi cultivation. Wasabi-zuke (wasabi pickled in sake lees) began to be sold at the station when it opened in 1889 (MAFF), and you can still buy it near the station.'),
          src: [CITY('/okushizuoka/spot/s000147.html', '静岡市 有東木', 'Shizuoka City: Utogi'), MAFF('36_3', 'わさび漬け', 'wasabi-zuke'), S('田丸屋本店', 'Tamaruya Honten', 'https://tamaruya.co.jp/')],
        },
        {
          id: 'sakuraebi', conf: 'ok',
          name: L('桜えび', 'Sakura shrimp'), kana: 'さくらえび',
          body: L('国内で水揚げされるのは駿河湾だけで、港は由比港と大井川港。漁は明治27年に始まった。漁期は春と秋で、6月11日〜9月30日は禁漁（由比港漁協）。', 'Landed in Japan only from Suruga Bay, at Yui and Oigawa ports; fishing began in 1894. There are spring and autumn seasons, and fishing is closed from 11 June to 30 September (Yui Port fishery cooperative).'),
          facts: [[L('2月下旬', 'Late February'), L('漁期外。冷凍、釜揚げ、素干し、かき揚げで味わう。', 'Out of season; eat it frozen, boiled, dried, or as kakiage.')]],
          src: [S('由比港漁協 桜えび', 'Yui Port fishery cooperative: sakura shrimp', 'https://www.yuikou.jp/sachi/sakuraebi/'), MAFF('36_28', '桜えびのかき揚げ', 'sakura-shrimp kakiage')],
        },
        {
          id: 'shirasu', conf: 'ok',
          name: L('しらす', 'Whitebait (shirasu)'), kana: 'しらす',
          body: L('用宗や由比などで水揚げされる。静岡市の公式ページは、禁漁期間を1月15日〜3月20日としている。', 'Landed at Mochimune, Yui, and elsewhere. The city gives the closed season as 15 January to 20 March.'),
          facts: [[L('2月下旬', 'Late February'), L('禁漁期間中で、生しらすは出ない。', 'Closed season; no raw whitebait.')]],
          src: [CITY('/s2473/s005021.html', '静岡市 しらすの禁漁期間', 'Shizuoka City: whitebait closed season'), MAFF('36_23', '生しらす丼', 'raw whitebait bowl')],
        },
        {
          id: 'maguro', conf: 'ok',
          name: L('まぐろ（清水港）', 'Tuna (Shimizu Port)'), kana: 'まぐろ',
          body: L('清水港（江尻地区）は冷凍まぐろの取扱量が日本一の港で、「みなとオアシス まぐろのまち清水」がある（国土交通省）。冷凍が主なので、季節を問わない。', 'Shimizu Port (Ejiri area) handles the most frozen tuna in Japan and is home to "Minato Oasis: Shimizu, the tuna town" (MLIT). Mostly frozen, so there is no season.'),
          src: [S('国土交通省 みなとオアシス まぐろのまち清水', 'MLIT: Minato Oasis Shimizu', 'https://www.mlit.go.jp/report/press/port04_hh_000207.html')],
        },
        {
          id: 'ichigo', conf: 'ok',
          name: L('石垣いちご', 'Stone-wall strawberries'), kana: 'いしがきいちご',
          body: L('久能山の南、駿河湾に面した斜面で、石垣の熱を使って育てるいちご。市の観光サイトは「120年続く観光いちご狩り発祥の地」と紹介している。', 'Strawberries grown on stone walls on the slopes south of Kunozan, facing Suruga Bay, using the warmth the stones hold. The city tourism site calls the area "the birthplace of strawberry-picking tourism, 120 years running".'),
          facts: [[L('2月下旬', 'Late February'), L('旬。1〜2月がおいしい時期とされる。', 'In season; January and February are said to be best.')]],
          src: [CITY('/s5984/s005520.html', '静岡市 久能いちご海岸通り', 'Shizuoka City: Kuno Ichigo Kaigan-dori'), VS('/spot/detail_22.html')],
        },
        {
          id: 'taimeshi', conf: 'ok',
          name: L('駅弁「鯛めし」', 'The "taimeshi" station bento'), kana: 'たいめし',
          body: L('静岡駅の駅弁の東海軒は、明治22年から汽車弁を売り、「元祖鯛めし」を名乗る。鯛めしは明治29年からある（ASTY静岡）。', 'Tokaiken, the Shizuoka Station bento maker, has sold train lunches since 1889 and calls itself the originator of "taimeshi" (sea-bream rice), sold since 1896 (ASTY Shizuoka).'),
          src: [S('東海軒 公式', 'Tokaiken (official)', 'https://www.tokaiken.jp/'), S('ASTY静岡 東海軒', 'ASTY Shizuoka: Tokaiken', 'https://www.asty-shizuoka.co.jp/asty/shopdata/204')],
        },
      ],
    },
    {
      id: 'souvenir',
      title: L('おみやげ', 'Souvenirs'),
      lead: L('帰りの新幹線の前に、静岡駅で買える。', 'All at Shizuoka Station, before your train home.'),
      items: [
        {
          id: 'rakuichi', reach: 'walk', ll: [34.9721, 138.3884], sched: {}, conf: 'ok',
          name: L('駿府楽市', 'Sunpu Rakuichi'), kana: 'すんぷらくいち',
          body: L('静岡駅のASTY静岡にある土産店。工芸品、お茶、菓子、わさび漬けなどがそろう。', 'A souvenir shop in ASTY Shizuoka at the station, with crafts, tea, sweets, and wasabi-zuke.'),
          facts: [[L('時間', 'Hours'), L('9:00〜21:00。休みは1月1日のみ。JR静岡駅から徒歩2分、TEL 054-251-1147', '9:00–21:00; closed only on 1 January. 2 min on foot from JR Shizuoka, +81-54-251-1147')]],
          src: [S('駿府楽市 店舗', 'Sunpu Rakuichi shops', 'https://sunpurakuichi.co.jp/tenpo/'), VS('/feature/detail_205.html')],
        },
        {
          id: 'parche', reach: 'walk', ll: [34.97213, 138.38835], sched: {}, conf: 'ok',
          name: L('静岡パルシェ 食彩館（田丸屋 パルシェ店ほか）', 'Shizuoka Parche food hall (incl. Tamaruya)'), kana: 'しずおかぱるしぇ',
          body: L('静岡駅の駅ビル。1階の食彩館に、わさび漬けの田丸屋や安倍川もちの店などが入る。', 'The station building; the 1st-floor food hall includes Tamaruya for wasabi-zuke and Abekawa mochi shops.'),
          facts: [[L('時間', 'Hours'), L('食彩館9:30〜20:00、本館10:00〜20:00（店により異なる）。葵区黒金町49', 'Food hall 9:30–20:00, main building 10:00–20:00 (varies by shop). Kurogane-cho 49')]],
          src: [S('静岡パルシェ', 'Shizuoka Parche', 'https://www.parche.co.jp/'), S('パルシェ 田丸屋', 'Parche: Tamaruya', 'https://www.parche.co.jp/tenants/55')],
        },
        {
          id: 'tokaiken', reach: 'walk', ll: [34.9721, 138.3884], sched: {}, conf: 'ok',
          name: L('東海軒 ASTY静岡店', 'Tokaiken, ASTY Shizuoka'), kana: 'とうかいけん',
          body: L('駅弁の東海軒の店。鯛めしなどを新幹線に持ち込める。', 'Tokaiken\'s station shop: take a taimeshi bento onto the shinkansen.'),
          facts: [[L('時間', 'Hours'), L('6:30〜21:00。TEL 054-287-7112', '6:30–21:00, +81-54-287-7112')]],
          src: [S('ASTY静岡 東海軒', 'ASTY Shizuoka: Tokaiken', 'https://www.asty-shizuoka.co.jp/asty/shopdata/204')],
        },
      ],
    },
  ],
};
