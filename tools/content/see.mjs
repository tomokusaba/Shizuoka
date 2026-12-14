// 「観る」ページ: 富士山の見える場所、日本平と久能山（Fig.3）、三保と清水港、街なかの美術館と山
// 出典は静岡市観光公式サイト（visit-shizuoka.com）、静岡県、各施設の公式サイト
import { L } from '../lib.mjs';
import { PREF, S } from './src.mjs';

const VS = (p, ja = '静岡市観光公式サイト', en = 'Shizuoka City tourism site') => S(ja, en, `https://www.visit-shizuoka.com${p}`);
const YUME = (p = '/', ja = '日本平夢テラス 公式', en = 'Nihondaira Yume Terrace (official)') => S(ja, en, `https://nihondaira-yume-terrace.jp${p}`);
const ROPE = (p = '/', ja = '日本平ロープウェイ 公式', en = 'Nihondaira Ropeway (official)') => S(ja, en, `https://ropeway.shizutetsu.co.jp${p}`);
const CRUISE = (p, ja, en) => S(ja, en, `https://www.shimizu-cruise.co.jp${p}`);
const NIHONDAIRA_PREF = PREF('/kankosports/bunkageijutsu/bunkazai/1002825/1041003/1041886/1004975/1021174.html', '静岡県 名勝 日本平', 'Shizuoka Prefecture: Nihondaira scenic site');
const KUNOZAN_PREF = PREF('/kankosports/bunkageijutsu/bunkazai/1002825/1041003/1041886/1004975/1021168.html', '静岡県 史跡 久能山', 'Shizuoka Prefecture: Kunozan historic site');

export const see = {
  title: L('観る', 'See'),
  h1: L('富士山と駿河湾を、高いところから', 'Mt. Fuji and Suruga Bay, from up high'),
  lead: L(
    '静岡市は、海から日本平の丘、安倍川の上流の山まで、高低差の大きな町だ。会場から歩いて行ける県庁の21階から、バスで登る日本平、そこからロープウェイで渡る久能山、世界遺産の構成資産になっている三保松原まで、富士山と駿河湾が見える場所を中心に案内する。富士山は雲で見えない日もある。',
    'Shizuoka city runs from the sea up to the Nihondaira hills and the mountains of the upper Abe River. This sheet focuses on places with views of Mt. Fuji and Suruga Bay: the 21st floor of the prefectural office, a walk from the venue; Nihondaira, up by bus; Kunozan, across by ropeway; and Miho no Matsubara, part of a World Heritage property. Fuji is hidden by cloud on some days.',
  ),
  fig: {
    no: 3,
    caption: L(
      '日本平から久能山、駿河湾への断面の模式図。日本平の標高307 m（静岡県）と久能山の高さ216 m（久能山東照宮）を縦に強調して描いた。日本平と久能山のあいだは歩いて行き来できず、ロープウェイ（1,065 m、約5分）で渡る。海側からは1,159段の石段を登る。横方向は縮尺どおりではない。',
      'A schematic section from Nihondaira to Kunozan and Suruga Bay, with Nihondaira\'s 307 m (Shizuoka Prefecture) and Kunozan\'s 216 m (Kunozan Toshogu) exaggerated vertically. You cannot walk between the two; a ropeway (1,065 m, about 5 minutes) crosses the valley. From the sea side, 1,159 stone steps climb to the shrine. Horizontal distances are not to scale.',
    ),
    copy: {
      title: L('Fig.3 日本平・久能山・駿河湾の断面の模式図', 'Fig.3 Section through Nihondaira, Kunozan, and Suruga Bay (schematic)'),
      desc: L('左の丘の頂上に展望施設、谷をロープウェイが渡って右の久能山の社殿へ。社殿から海へ向かって石段がジグザグに下り、右端は駿河湾。', 'An observation building on the hilltop at left; a ropeway crosses the valley to the shrine on Kunozan at right. Stone steps zigzag from the shrine down toward the sea, with Suruga Bay at far right.'),
      h1: L('日本平 307 m', 'Nihondaira 307 m'),
      h2: L('久能山 216 m', 'Kunozan 216 m'),
      note: L('縦方向を強調。横方向は縮尺どおりでない', 'Vertical exaggerated; not to scale horizontally'),
    },
    legend: [
      [302, L('日本平の山頂と日本平夢テラス', 'Nihondaira summit and Yume Terrace')],
      [304, L('日本平ロープウェイ（1,065 m、約5分）', 'Nihondaira Ropeway (1,065 m, about 5 min)')],
      [306, L('久能山東照宮（社殿は国宝）', 'Kunozan Toshogu (halls are National Treasures)')],
      [308, L('表参道の石段（1,159段、約20分）', 'Front approach steps (1,159 steps, about 20 min)')],
      [310, L('駿河湾', 'Suruga Bay')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('2月下旬の見どころと注意', 'Late February: what to see and what to watch'),
      items: [
        L('富士山は、空気の澄む秋から春がよく見える時期だと、清水港のクルーズの運航会社が案内している。見える確率を示した公式の統計は見つからなかった。日本平夢テラスは公式サイトで24時間のライブカメラを公開しているので、出かける前に見ておける。', 'The Shimizu Port cruise operator says autumn to spring, when the air is clear, is a good time to see Mt. Fuji. We found no official statistics on how often it is visible. Nihondaira Yume Terrace streams a 24-hour live camera on its site, so you can check before setting out.'),
        L('第30回日本平梅まつりは2月13日（土）・14日（日）で、会期の2週間前に終わる。日本平梅園には約350本の梅があり、26日以降に花が残っているかは分からない。久能山の梅林や寒桜は2月ごろが見ごろと東照宮が案内している。', 'The 30th Nihondaira Plum Festival is on 13 and 14 February, two weeks before the conference. The plum garden has about 350 trees, and whether blossoms remain after the 26th is uncertain. Kunozan Toshogu says its plum grove and winter cherries are at their best around February.'),
        L('27日（土）14:30から、IAIスタジアム日本平で清水エスパルスのホームゲームがある（クラブ公式、日程は変わることがある）。午後の清水方面のバスや道路は混む見込み。', 'On Saturday the 27th at 14:30, Shimizu S-Pulse play a home game at IAI Stadium Nihondaira (club site; fixtures may change). Expect buses and roads toward Shimizu to be busy in the afternoon.'),
      ],
      src: [CRUISE('/baycruise/', '富士山清水みなとクルーズ', 'Mt. Fuji Shimizu Port Cruise'), YUME(), S('日本平梅まつり', 'Nihondaira Plum Festival', 'https://www.visit-shizuoka.com/event/detail_482.html'), S('久能山東照宮', 'Kunozan Toshogu', 'https://www.toshogu.or.jp/'), S('清水エスパルス 試合日程', 'Shimizu S-Pulse fixtures', 'https://www.s-pulse.co.jp/games/2026-27')],
    },
  ],
  groups: [
    {
      id: 'fujiview',
      title: L('富士山を見る', 'Seeing Mt. Fuji'),
      lead: L('会場から歩いて行ける展望ロビーと、広重が描いた峠。日本平と三保松原からも富士山が見える（下の項目）。', 'An observation lobby within walking distance of the venue, and a pass Hiroshige drew. Mt. Fuji can also be seen from Nihondaira and Miho no Matsubara (below).'),
      items: [
        {
          id: 'kencho-lobby', reach: 'walk', ll: [34.97697, 138.38367], sched: { nth: { dow: 6, n: [3] } }, conf: 'ok',
          name: L('静岡県庁別館21階 富士山展望ロビー', 'Mt. Fuji observation lobby, 21F of the prefectural annex'), kana: 'ふじさんてんぼうろびー',
          body: L('県庁別館の最上階にある無料の展望ロビーで、名前のとおり晴れた日には富士山を望める。会場から最も近い高い場所。県庁は駿府城の三ノ丸の辺りにあり、すぐ北が駿府城公園。', 'A free observation lobby on the top floor of the prefectural annex, named for its view of Mt. Fuji on clear days, and the nearest high point to the venue. The prefectural office stands in what was the castle\'s outer bailey, with Sunpu Castle Park just to the north.'),
          facts: [
            [L('時間', 'Hours'), L('平日8:30〜18:00、土日祝10:00〜18:00。毎月第3土曜とその翌日の日曜、12月29日〜1月3日は休み。無料', 'Weekdays 8:30–18:00, weekends and holidays 10:00–18:00. Closed the 3rd Saturday of each month and the following Sunday, and 29 December – 3 January. Free')],
            [L('2027年2月', 'February 2027'), L('休みは20日（土）・21日（日）で、26〜28日は開いている見込み', 'Closed on the 20th and 21st; open 26–28 by the published rule')],
            [L('場所', 'Location'), L('葵区追手町9-6。会場から北西へ歩いて約5分', 'Otemachi 9-6, Aoi-ku; about 5 min northwest of the venue on foot')],
          ],
          src: [PREF('/kensei/introduction/kenchosha/1002011/1011944.html', '静岡県 富士山展望ロビー', 'Shizuoka Prefecture: Mt. Fuji observation lobby')],
        },
        {
          id: 'satta', reach: 'far', ll: [35.07194, 138.5412], sched: {}, conf: 'ok',
          name: L('薩埵峠', 'Satta Pass'), kana: 'さったとうげ',
          body: L('興津と由比のあいだの峠。展望台から、駿河湾越しの富士山と、眼下を走る東名高速・国道1号・JRが一度に見える。広重の「東海道五十三次 由井 薩埵嶺」に描かれた場所。', 'A pass between Okitsu and Yui. From the viewing deck you see Mt. Fuji across Suruga Bay, with the Tomei Expressway, Route 1, and the JR line running below. Hiroshige drew it in his Tokaido series.'),
          facts: [
            [L('歩く', 'Walking'), L('JR興津駅から約2.9〜3.4 km（約45〜50分）、JR由比駅から約3.7 km（約50分）', 'About 2.9–3.4 km (45–50 min) from JR Okitsu, or 3.7 km (about 50 min) from JR Yui')],
            [L('注意', 'Note'), L('駐車場は展望台に8台ほどで、大型車は入れない。市のページは野生動物への注意を呼びかけている', 'About 8 parking spaces at the deck, no large vehicles. The city warns about wildlife')],
          ],
          src: [VS('/spot/detail_233.html'), S('静岡市 薩埵峠', 'Shizuoka City: Satta Pass', 'https://www.city.shizuoka.lg.jp/s5423/s004423.html'), S('静岡市 薩埵峠ハイキングマップ（PDF）', 'Shizuoka City: Satta Pass hiking map (PDF)', 'https://www.city.shizuoka.lg.jp/documents/4320/000690160.pdf')],
        },
      ],
    },
    {
      id: 'nihondaira',
      title: L('日本平と久能山（Fig.3）', 'Nihondaira and Kunozan (Fig.3)'),
      lead: L('日本平は静岡市と清水のあいだの丘で、国の名勝。山頂までは新静岡や静岡駅からバスで約40〜50分。久能山東照宮へは、ロープウェイで渡る。東照宮の説明は「歴史」の章にある。', 'Nihondaira, a hill between central Shizuoka and Shimizu, is a national Place of Scenic Beauty, about 40–50 minutes by bus from Shin-Shizuoka or Shizuoka Station. Kunozan Toshogu is reached by ropeway; it is described on the History sheet.'),
      items: [
        {
          id: 'yume-terrace', reach: 'far', ll: [34.97472, 138.46586], sched: { nth: { dow: 2, n: [2] } }, conf: 'ok',
          name: L('日本平夢テラス', 'Nihondaira Yume Terrace'), kana: 'にほんだいらゆめてらす',
          body: L('日本平の山頂にある展望施設で、隈研吾建築都市設計事務所の設計、2018年開館。1周約200 mの屋外の展望回廊は無料で、終日歩ける。富士山、駿河湾、静岡の市街、伊豆半島が見える。', 'An observation building on the Nihondaira summit, designed by Kengo Kuma and Associates and opened in 2018. A 200 m outdoor gallery circles it, free and open all day, with views of Mt. Fuji, Suruga Bay, the city, and the Izu Peninsula.'),
          facts: [
            [L('時間', 'Hours'), L('日〜金は17:00まで、土曜は21:00まで（最終入館は30分前）。毎月第2火曜（祝日の場合は翌平日）と12月26日〜31日は休み', 'Sunday to Friday until 17:00, Saturday until 21:00 (last entry 30 min before). Closed the 2nd Tuesday of each month (next weekday if a holiday) and 26–31 December')],
            [L('料金', 'Admission'), L('展望施設は2026年10月から一般100円。展望回廊は無料', 'Observation floor ¥100 for adults since October 2026; the outdoor gallery is free')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口のバス乗り場11から日本平線で約40分、「日本平夢テラス入口」下車、徒歩約5分（公式）', 'About 40 min on the Nihondaira line from JR Shizuoka north-exit stop 11 to Nihondaira Yume Terrace Iriguchi, then about 5 min on foot (official)')],
            [L('2027年2月', 'February 2027'), L('27日（土）は21時まで開いている。休館日は9日（火）', 'Open until 21:00 on Saturday the 27th; the February closing day is the 9th')],
          ],
          src: [YUME(), YUME('/guide/', '日本平夢テラス 利用案内', 'Nihondaira Yume Terrace: guide'), VS('/spot/detail_329.html'), NIHONDAIRA_PREF],
        },
        {
          id: 'ropeway', reach: 'far', ll: [34.97358, 138.46383], sched: {}, conf: 'check',
          name: L('日本平ロープウェイ', 'Nihondaira Ropeway'), kana: 'にほんだいらろーぷうぇい',
          body: L('日本平の山頂と久能山を結ぶロープウェイ。営業キロ1,065 m、約5分で谷を渡る。公式サイトは「日本平と久能山の間は徒歩での往来はできません」と書いている。', 'A ropeway linking the Nihondaira summit and Kunozan, 1,065 m and about 5 minutes across the valley. Its site says you cannot walk between Nihondaira and Kunozan.'),
          facts: [
            [L('運賃', 'Fare'), L('大人 往復1,250円・片道700円。久能山東照宮の拝観とのセット券1,950円', 'Adults ¥1,250 return, ¥700 one way; ¥1,950 with Kunozan Toshogu admission')],
            [L('運行時間', 'Hours'), L('久能山東照宮のサイトは日本平駅発9:10〜16:45、ロープウェイ公式の時刻表は9:30発からに見え、食い違っている。乗る前に公式で確かめる', 'Kunozan Toshogu\'s site gives departures from Nihondaira 9:10–16:45; the ropeway\'s own timetable appears to start at 9:30. Check before you go')],
            [L('注意', 'Note'), L('2026年12月1日〜21日は設備更新で運休した。震度4以上の地震で止まり、南海トラフ地震臨時情報が出たときは原則運休', 'Suspended 1–21 December 2026 for equipment work. It stops for earthquakes of seismic intensity 4 or more, and generally does not run when a Nankai Trough advisory is issued')],
          ],
          src: [ROPE(), ROPE('/information/', '日本平ロープウェイ 料金', 'Nihondaira Ropeway: fares'), ROPE('/important/20260318/3448/', '日本平ロープウェイ 運休のお知らせ', 'Nihondaira Ropeway: suspension notice'), S('久能山東照宮 アクセス', 'Kunozan Toshogu: access', 'https://www.toshogu.or.jp/access/'), KUNOZAN_PREF],
        },
        {
          id: 'ume', reach: 'far', ll: [34.97619, 138.46432], sched: {}, conf: 'ok',
          name: L('日本平梅園', 'Nihondaira Plum Garden'), kana: 'にほんだいらばいえん',
          body: L('日本平の山頂にある梅園で、約350本の梅がある。梅まつりは2月13日・14日で会期より前だが、梅園そのものはいつでも歩ける。', 'A plum garden on the summit with about 350 trees. The festival is on 13–14 February, before the conference, but the garden can be walked at any time.'),
          facts: [[L('問い合わせ', 'Contact'), L('日本平 久能山観光協会 TEL 054-335-1134', 'Nihondaira Kunozan Tourism Association, +81-54-335-1134')]],
          src: [VS('/spot/detail_292.html'), S('日本平梅まつり', 'Nihondaira Plum Festival', 'https://www.visit-shizuoka.com/event/detail_482.html')],
        },
        {
          id: 'zoo', reach: 'bus', ll: [34.98041, 138.43933], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('静岡市立日本平動物園', 'Nihondaira Zoo'), kana: 'にほんだいらどうぶつえん',
          body: L('日本平のふもとにある市立の動物園。JR東静岡駅からバスで行ける。', 'A city zoo at the foot of Nihondaira, reached by bus from JR Higashi-Shizuoka Station.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:30（入園16:00まで）。月曜休み（祝日の場合は翌平日）', '9:00–16:30 (last entry 16:00); closed Mondays (next weekday if a holiday)')],
            [L('料金', 'Admission'), L('大人620円、小中学生150円', 'Adults ¥620, children ¥150')],
            [L('行き方', 'Getting there'), L('静岡駅北口からバス約25分、または東静岡駅南口からバス約10分＋徒歩約5分', 'About 25 min by bus from Shizuoka Station north exit, or 10 min by bus from Higashi-Shizuoka south exit plus 5 min on foot')],
          ],
          src: [S('日本平動物園 利用案内', 'Nihondaira Zoo: visiting', 'https://www.nhdzoo.jp/sp/info/'), S('静岡市 日本平動物園', 'Shizuoka City: Nihondaira Zoo', 'https://www.city.shizuoka.lg.jp/s5984/s005533.html')],
        },
      ],
    },
    {
      id: 'shimizu-miho',
      title: L('三保と清水港', 'Miho and Shimizu Port'),
      lead: L('清水駅か新清水駅から、バスか水上バスで。清水港は、明治に開港した茶の輸出の港で、いまは冷凍まぐろの港でもある（「食べる」の章）。', 'From Shimizu or Shin-Shimizu Station by bus or water bus. Shimizu Port opened in the Meiji era for tea exports and is now also a frozen-tuna port (see the Eat sheet).'),
      items: [
        {
          id: 'miho', reach: 'far', ll: [34.99472, 138.52229], sched: {}, conf: 'ok',
          name: L('三保松原（神の道・羽衣の松）', 'Miho no Matsubara (Kami-no-michi and the Hagoromo pine)'), kana: 'みほのまつばら',
          body: L('約3万本の松が続く海岸で、市の観光サイトは大正時代に指定された「日本初の名勝」と紹介している。2013年に世界文化遺産「富士山」の構成資産になった。天女の羽衣伝説の舞台で、御穂神社から羽衣の松まで、松並木の木道「神の道」が約500 m続く。いつでも無料で歩ける。', 'A shore of about 30,000 pines, which the city tourism site calls Japan\'s first designated Place of Scenic Beauty (Taisho era), and since 2013 a component of the Fujisan World Heritage property. It is the setting of the legend of the celestial robe; a boardwalk lined with pines, Kami-no-michi, runs about 500 m from Miho Shrine to the Hagoromo pine. Open at all times, free.'),
          facts: [
            [L('行き方', 'Getting there'), L('JR清水駅か新清水駅から三保山の手線のバスで約25分、「三保松原入口」下車、徒歩約15分。土日祝は「世界遺産三保松原」バス停から徒歩約5分（みほしるべの案内）', 'About 25 min on the Miho Yamanote bus from JR Shimizu or Shin-Shimizu to Miho-no-Matsubara Iriguchi, then about 15 min on foot. On weekends and holidays, the Sekai-isan Miho-no-Matsubara stop is about 5 min on foot (per Mihoshirube)')],
          ],
          src: [VS('/spot/detail_255.html'), VS('/spot/detail_409.html', '静岡市観光公式サイト 神の道', 'Shizuoka City tourism site: Kami-no-michi'), VS('/spot/detail_326.html', '静岡市観光公式サイト 羽衣の松', 'Shizuoka City tourism site: Hagoromo pine'), PREF('/kankosports/kanko/mtfuji/1002809/1002802/1020132.html', '静岡県 三保松原', 'Shizuoka Prefecture: Miho no Matsubara')],
        },
        {
          id: 'mihoshirube', reach: 'far', ll: [34.99551, 138.52273], sched: {}, conf: 'ok',
          name: L('みほしるべ（静岡市三保松原文化創造センター）', 'Mihoshirube (Miho no Matsubara visitor center)'), kana: 'みほしるべ',
          body: L('三保松原の入口にある市の施設で、2019年開館。展示室、映像シアター、足湯、屋上テラスがあり、入館は無料。観光案内所も兼ねる。', 'A city facility at the entrance to Miho no Matsubara, opened in 2019, with an exhibition room, video theater, footbath, and rooftop terrace. Free. It doubles as a tourist information center.'),
          facts: [[L('時間', 'Hours'), L('9:00〜16:30、年中無休。TEL 054-340-2100', '9:00–16:30, open every day. +81-54-340-2100')]],
          src: [S('みほしるべ 公式', 'Mihoshirube (official)', 'https://miho-no-matsubara.jp/center'), VS('/spot/detail_537.html')],
        },
        {
          id: 'dreamplaza', reach: 'far', ll: [35.00949, 138.49303], sched: {}, conf: 'check',
          name: L('エスパルスドリームプラザ', 'S-Pulse Dream Plaza'), kana: 'えすぱるすどりーむぷらざ',
          body: L('清水港に面した商業施設で、約70店が入る。清水すし横丁、駿河みやげ横丁、観覧車がある。3階に、ちびまる子ちゃんランドがある（「文化」の章）。', 'A harbor-side complex with about 70 shops, including a sushi alley, a souvenir alley, and a Ferris wheel. Chibi Maruko-chan Land is on the 3rd floor (see the Culture sheet).'),
          facts: [
            [L('時間', 'Hours'), L('物販10:00〜20:00、飲食11:00〜21:00（店により異なる）。定休日は公式に記載がない', 'Shops 10:00–20:00, restaurants 11:00–21:00 (varies by shop). No closing day is stated')],
            [L('行き方', 'Getting there'), L('JR清水駅か新清水駅から三保山の手線のバスで「波止場」下車、徒歩1分', 'Miho Yamanote bus from JR Shimizu or Shin-Shimizu to Hatoba, then 1 min on foot')],
          ],
          src: [S('エスパルスドリームプラザ 公式', 'S-Pulse Dream Plaza (official)', 'https://www.dream-plaza.co.jp/about/'), S('エスパルスドリームプラザ アクセス', 'S-Pulse Dream Plaza: access', 'https://www.dream-plaza.co.jp/access/')],
        },
        {
          id: 'cruise', reach: 'far', ll: [35.00982, 138.49519], sched: { maybe: true }, conf: 'check',
          name: L('清水港の水上バスとクルーズ', 'Shimizu Port water bus and cruise'), kana: 'しみずこう すいじょうばす',
          body: L('水上バス「三保羽衣ライン」は、日の出（ドリームプラザ）から江尻（JR清水駅の東口側、河岸の市）、三保を回る。江尻から三保まで約15分。ほかに、日の出から40分の「富士山清水みなとクルーズ」がある。', 'The Miho Hagoromo Line water bus loops from Hinode (Dream Plaza) to Ejiri (by JR Shimizu east exit and Kashi-no-Ichi) and Miho; Ejiri to Miho takes about 15 minutes. There is also a 40-minute Mt. Fuji Shimizu Port Cruise from Hinode.'),
          facts: [
            [L('水上バス', 'Water bus'), L('1区間 大人1,000円、1周1,800円。2026年4月改定の時刻表では1日7便、江尻発は10:15〜16:15の毎時15分', 'Adults ¥1,000 per leg, ¥1,800 for the loop. The April 2026 timetable has 7 sailings a day, leaving Ejiri at :15 past each hour from 10:15 to 16:15')],
            [L('クルーズ', 'Cruise'), L('日の出発11:30・13:00・14:00・15:00、約40分、大人2,000円', 'From Hinode at 11:30, 13:00, 14:00, and 15:00, about 40 min, adults ¥2,000')],
            [L('注意', 'Note'), L('天候で運休や変更がある。運航状況は公式で確かめる。TEL 054-353-2222', 'Weather can cancel or change sailings; check the official status. +81-54-353-2222')],
          ],
          src: [CRUISE('/waterbus/', '清水港 水上バス', 'Shimizu Port water bus'), CRUISE('/fare/', '清水港 運賃', 'Shimizu Port fares'), CRUISE('/baycruise/', '富士山清水みなとクルーズ', 'Mt. Fuji Shimizu Port Cruise')],
        },
      ],
    },
    {
      id: 'town',
      title: L('街なかの美術館と山', 'Museums and a hill in town'),
      lead: L('会場から歩けるか、静鉄で数駅のところ。雨の日にも向く。', 'Within walking distance of the venue or a few stops on the Shizutetsu line; good on rainy days too.'),
      items: [
        {
          id: 'shizubi', reach: 'walk', ll: [34.97237, 138.3867], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('静岡市美術館', 'Shizuoka City Museum of Art'), kana: 'しずおかしびじゅつかん',
          body: L('JR静岡駅の北口、葵タワーの3階にある美術館。2027年1月23日から3月28日まで「竹久夢二 時代を創る表現者」展を開く（約500点、2月16日から後期）。', 'A museum on the 3rd floor of Aoi Tower by JR Shizuoka north exit. From 23 January to 28 March 2027 it shows "Takehisa Yumeji", about 500 works, with the second half from 16 February.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜19:00（入場は30分前まで）。月曜休み（祝日の場合は翌日）', '10:00–19:00 (last entry 30 min before); closed Mondays (next day if a holiday)')],
            [L('料金', 'Admission'), L('夢二展 一般1,600円（前売・団体1,400円）、大高生・70歳以上1,200円、中学生以下無料', 'Yumeji exhibition adults ¥1,600 (advance or group ¥1,400), students and 70+ ¥1,200, junior high and under free')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口から地下道で約3分', 'About 3 min from JR Shizuoka north exit via the underground passage')],
          ],
          src: [S('静岡市美術館 利用案内', 'Shizuoka City Museum of Art: about', 'https://shizubi.jp/museum_guide/about/'), S('静岡市美術館 竹久夢二展', 'Shizuoka City Museum of Art: Yumeji exhibition', 'https://shizubi.jp/exhibition/20270123_takehisayumeji/270123_01.php')],
        },
        {
          id: 'spmoa', reach: 'bus', ll: [34.992, 138.44569], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('静岡県立美術館（ロダン館）', 'Shizuoka Prefectural Museum of Art (Rodin Wing)'), kana: 'しずおかけんりつびじゅつかん',
          body: L('草薙の丘にある県立の美術館で、ロダンの彫刻を集めたロダン館がある。2027年1月23日から3月28日まで、開館40周年記念展「おかげさまで展」を開く。', 'The prefectural art museum on the Kusanagi hill, with a Rodin Wing of his sculpture. From 23 January to 28 March 2027 it holds a 40th-anniversary exhibition.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜17:30（入場17:00まで）。月曜休み（祝日の場合は翌日）', '10:00–17:30 (last entry 17:00); closed Mondays (next day if a holiday)')],
            [L('料金', 'Admission'), L('企画展 一般1,200円、大学生以下無料。収蔵品展500円。ロダン館は観覧料に含まれる', 'Special exhibition adults ¥1,200, university students and under free; collection ¥500; the Rodin Wing is included')],
            [L('行き方', 'Getting there'), L('静鉄の県立美術館前駅から', 'From Kenritsu-bijutsukan-mae Station on the Shizutetsu line')],
          ],
          src: [S('静岡県立美術館 公式', 'Shizuoka Prefectural Museum of Art (official)', 'https://www.spmoa.shizuoka.shizuoka.jp/'), S('静岡県立美術館 利用案内', 'Shizuoka Prefectural Museum of Art: guide', 'https://www.spmoa.shizuoka.shizuoka.jp/guide/')],
        },
        {
          id: 'shizuhata', reach: 'town', ll: [34.9856, 138.37462], sched: {}, conf: 'ok',
          name: L('賤機山', 'Mt. Shizuhata'), kana: 'しずはたやま',
          body: L('静岡浅間神社の裏にある山で、賤機山公園の最高地点は231 m。市街地と駿河湾を見下ろす。浅間神社のそばには、国の史跡の賤機山古墳がある。', 'The hill behind Shizuoka Sengen Shrine; the highest point of Shizuhatayama Park is 231 m, overlooking the city and Suruga Bay. Near the shrine is the Shizuhatayama Kofun, a national Historic Site.'),
          facts: [[L('行き方', 'Getting there'), L('静岡浅間神社から登る（「歴史」の章）。古墳は「赤鳥居前」バス停から徒歩3分', 'Climb from Shizuoka Sengen Shrine (see the History sheet); the kofun is 3 min on foot from the Akatorii-mae bus stop')]],
          src: [VS('/spot/detail_331.html'), VS('/spot/detail_369.html', '静岡市観光公式サイト 賤機山古墳', 'Shizuoka City tourism site: Shizuhatayama Kofun')],
        },
        {
          id: 'rukuru', reach: 'walk', ll: [34.9708, 138.39037], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'check',
          name: L('静岡科学館 る・く・る', 'Shizuoka Science Museum Ru-Ku-Ru'), kana: 'しずおかかがくかん るくる',
          body: L('JR静岡駅南口のエスパティオ8〜10階にある科学館。28日（日）に「わくわく科学工作」がある。', 'A science museum on the 8th–10th floors of the Espatio building by JR Shizuoka south exit, with a hands-on craft event on Sunday the 28th.'),
          facts: [
            [L('時間', 'Hours'), L('9:30〜17:00（入館16:30まで）。月曜休み（祝日の場合は翌日）', '9:30–17:00 (last entry 16:30); closed Mondays (next day if a holiday)')],
            [L('料金', 'Admission'), L('入館料は公式で確認できなかった', 'We could not confirm admission on an official page')],
          ],
          src: [S('静岡科学館 る・く・る', 'Shizuoka Science Museum Ru-Ku-Ru', 'https://www.rukuru.jp/'), S('静岡市文化振興財団 る・く・る', 'Shizuoka City Cultural Foundation: Ru-Ku-Ru', 'https://www.scpf.shizuoka-city.or.jp/shisetsu/shisetsu06/')],
        },
      ],
    },
  ],
};
