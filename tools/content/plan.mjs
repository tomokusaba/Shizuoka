// 「プラン」ページ: 前日・当日・翌日の目安と、時間別のモデルプラン
// 時刻・所要は各項目の出典にもとづく。組み合わせ方と全体の所要は筆者の見積り（印: 推測）。
import { L } from '../lib.mjs';
import { PYCON, S } from './src.mjs';

const JUSTLINE_NIHONDAIRA = S('しずてつジャストライン 日本平線 時刻表（PDF、2026年10月改正）', 'Shizutetsu Justline: Nihondaira line timetable (PDF, Oct 2026)', 'https://www.justline.co.jp/wp-content/uploads/2026/10/c45e4f3b7629ed9ac7da99dd5d6dd69a.pdf');
const JUSTLINE_ISHIDA = S('しずてつジャストライン 石田街道線 時刻表（PDF、2026年10月改正）', 'Shizutetsu Justline: Ishida-kaido line timetable (PDF, Oct 2026)', 'https://www.justline.co.jp/wp-content/uploads/2026/10/4837efa577d75abc84480ead78a1d7bd.pdf');
const JUSTLINE_MIHO = S('しずてつジャストライン 三保山の手線 時刻表（PDF、2026年10月改正）', 'Shizutetsu Justline: Miho Yamanote line timetable (PDF, Oct 2026)', 'https://www.justline.co.jp/wp-content/uploads/2026/10/700a3c597084a08ffa80595e18e5a541.pdf');
const KUNO_TICKET = S('しずてつジャストライン 久能山セット券', 'Shizutetsu Justline: Kunozan set ticket', 'https://www.justline.co.jp/ticket/kunoticket/');
const WATERBUS = S('清水港 水上バス', 'Shimizu Port water bus', 'https://www.shimizu-cruise.co.jp/waterbus/');

export const plan = {
  title: L('プラン', 'Plan'),
  h1: L('前日・当日・翌日の使い方', 'Using the day before, the day of, and the day after'),
  lead: L(
    'カンファレンスは2027年2月27日（土）の1日。前日の金曜と翌日の日曜を含めた3日間で、曜日によって変わることを先に並べ、そのあとに使える時間ごとのモデルプランを示す。各施設の時間は出典どおりだが、組み合わせ方と全体の所要時間は筆者の見積りで、「推測」の印をつけた。',
    'The conference is one day, Saturday 27 February 2027. For the three days from the Friday before to the Sunday after, this sheet first lists what changes by weekday, then gives model plans for the time you have. Each facility\'s hours follow its source, but how they are combined and the overall timings are the author\'s estimates, marked "guess".',
  ),
  sections: [
    {
      id: 'timing',
      title: L('3日間の違い（2月26日〜28日）', 'How the three days differ (26–28 February)'),
      lead: L('曜日で変わることだけを抜き出した。カンファレンスと懇親会の時間・場所は、PyCon mini Shizuoka 2027の公式サイトで確かめる。', 'Only what changes by weekday. For conference and party times and places, see the PyCon mini Shizuoka 2027 official site.'),
      blocks: [
        {
          type: 'timing',
          cols: [
            { h: L('2/26', '26 Feb'), w: L('金・前日', 'Fri, the day before'), what: L('静岡おでん祭は16:00〜21:00。平日なので、タミヤ本社の見学（予約制）ができるのはこの日だけ。静岡平和資料センター（金土日に開館）も開いている。', 'The Shizuoka Oden Festival runs 16:00–21:00. As a weekday, it is the only day you can tour Tamiya\'s head office (by reservation). The Shizuoka Peace Museum Center (open Friday to Sunday) is open.') },
            { h: L('2/27', '27 Feb'), w: L('土・当日', 'Sat, conference day'), what: L('カンファレンスと懇親会（会場は公式で発表予定）。おでん祭は10:00〜21:00。日本平夢テラスは土曜だけ21:00まで。14:30から清水エスパルスのホームゲームがあり、清水方面のバスが混む見込み。', 'The conference and the party (venue to be announced officially). The oden festival runs 10:00–21:00. Nihondaira Yume Terrace stays open to 21:00 on Saturdays only. S-Pulse play at home from 14:30, so buses toward Shimizu will be busy.') },
            { h: L('2/28', '28 Feb'), w: L('日・翌日', 'Sun, the day after'), what: L('おでん祭の最終日（10:00〜18:00）。三河屋と、青葉横丁の多くの店は日曜休み。するがヌーン茶もこの日まで。宝台院と日本人形博物館は、日曜の拝観・入館に予約が要るとの記載がある。', 'Last day of the oden festival (10:00–18:00). Mikawaya and many shops in Aoba Yokocho close on Sundays. Suruga Noon-tea ends today. Hodai-in and the Japanese Doll Museum are listed as needing reservations on Sundays.') },
          ],
        },
        {
          type: 'p',
          t: L('各施設の曜日ごとの目安は、「食べる」「観る」「歴史」「文化」の各項目の右にある ○△× で見られる。○は定休日などに当たらない、△は要確認、×は休みに当たる見込み。2027年の実際の営業カレンダーではない。', 'Each entry on the Eat, See, History, and Culture sheets shows a mark for the three days: a circle when no closing rule applies, a triangle for "check", and a cross when closed. These come from published rules, not from a 2027 calendar.'),
        },
        { type: 'src', src: [PYCON('/2027'), S('静岡おでん祭 公式', 'Shizuoka Oden Festival (official)', 'https://odenfair.com/'), S('清水エスパルス 試合日程', 'Shimizu S-Pulse fixtures', 'https://www.s-pulse.co.jp/games/2026-27')] },
      ],
    },
    {
      id: 'plans',
      title: L('時間別のモデルプラン', 'Model plans by available time'),
      lead: L('バスの時刻は2026年10月改正の土日祝ダイヤによる。2027年2月のダイヤは乗る前に公式で確かめる。', 'Bus times are from the weekend and holiday timetable revised in October 2026. Check the February 2027 timetable officially before you ride.'),
      blocks: [
        {
          type: 'plan',
          id: 'lunch',
          title: L('昼休みの約1時間', 'A lunch hour'),
          dur: L('推測（昼休みの長さは未確認）', 'Guess (lunch break length unconfirmed)'),
          steps: [
            { tm: '0:00', t: L('案A：会場の隣の新静岡セノバ5階のレストラン街。移動がいちばん短い。', 'Plan A: the restaurant floor on the 5th floor of Shin-Shizuoka CENOVA, next door. The shortest trip.'), href: 'eat/#cenova', guess: true },
            { tm: '0:00', t: L('案B：筆者の選の「戸隠」で、そばを。会場から歩いて行ける。昼どきは満席のことがあるので、早めに出る。', 'Plan B: soba at Togakushi, the author\'s pick, within walking distance. It can be full at lunchtime, so leave early.'), href: 'eat/#togakushi', guess: true },
            { tm: '0:45', t: L('帰りに、駅北口の地下の「一茶」でお茶を一杯飲むか、会場へ戻る。', 'On the way back, a cup of tea at Issa under the station\'s north exit, or straight back to the venue.'), href: 'eat/#issa', guess: true },
          ],
        },
        {
          type: 'plan',
          id: 'evening',
          title: L('カンファレンスのあと：おでんの夜', 'After the conference: an oden evening'),
          dur: L('推測（懇親会の時間は未発表）', 'Guess (party time not yet announced)'),
          steps: [
            { tm: '0:00', t: L('会場から歩いて、青葉シンボルロードの静岡おでん祭へ。27日（土）は21:00まで。', 'Walk from the venue to the Shizuoka Oden Festival on the Aoba Symbol Road, open until 21:00 on Saturday.'), href: 'eat/#odenfair', guess: true },
            { tm: '1:00', t: L('青葉横丁へ。三河屋は入れ替え制（18:45・20:20の回）で、原則予約できない。', 'On to Aoba Yokocho. Mikawaya seats in turns (18:45 and 20:20) and generally takes no reservations.'), href: 'eat/#mikawaya', guess: true },
            { tm: '2:30', t: L('駅へ戻る。会場から駅まで歩いて5〜10分。', 'Back to the station, 5–10 minutes on foot from the venue area.'), href: 'access/#station', guess: true },
          ],
          note: L('懇親会の時間と場所が決まったら、それに合わせて前後に組み込む。', 'Once the party time and place are announced, fit this around it.'),
        },
        {
          type: 'plan',
          id: 'friday',
          title: L('前日の午後：駿府城下を歩いて、おでん祭へ', 'The afternoon before: the castle town, then the oden festival'),
          dur: L('約4時間・推測', 'About 4 hours, guess'),
          steps: [
            { tm: '0:00', t: L('県庁別館21階の富士山展望ロビー（平日は8:30〜18:00、無料）で、町と富士山を見渡す。', 'Look over the town and Mt. Fuji from the 21st-floor lobby of the prefectural annex (weekdays 8:30–18:00, free).'), href: 'see/#kencho-lobby', guess: true },
            { tm: '0:40', t: L('駿府城公園の東御門・巽櫓と紅葉山庭園（入場は16:00まで）。', 'The East Gate and Tatsumi turret and Momijiyama Garden at Sunpu Castle Park (last entry 16:00).'), href: 'history/#sunpu-castle', guess: true },
            { tm: '1:50', t: L('向かいの静岡市歴史博物館（18:00まで）。特別展「絵地図と古写真で静岡めぐり」を開催中。', 'Across the road, the Shizuoka City Museum of History (to 18:00), with its special exhibition of pictorial maps and old photographs.'), href: 'history/#museum', guess: true },
            { tm: '3:30', t: L('16:00に始まる静岡おでん祭へ。', 'The Shizuoka Oden Festival, which opens at 16:00.'), href: 'eat/#odenfair', guess: true },
          ],
        },
        {
          type: 'plan',
          id: 'kunozan',
          title: L('日曜の半日A：日本平から久能山、いちごへ', 'Sunday half-day A: Nihondaira to Kunozan, then strawberries'),
          dur: L('約5〜6時間・推測', 'About 5–6 hours, guess'),
          steps: [
            { tm: '9:00', t: L('新静岡のバス乗り場5から日本平線で「日本平ロープウェイ」へ（約47分）。日本平夢テラスに寄るなら「日本平夢テラス入口」で降りる。', 'From Shin-Shizuoka stop 5, take the Nihondaira line to Nihondaira Ropeway (about 47 min). For Yume Terrace, get off at Nihondaira Yume Terrace Iriguchi.'), href: 'see/#yume-terrace' },
            { tm: '10:00', t: L('ロープウェイで久能山へ（約5分）。久能山東照宮の社殿と博物館。', 'Ropeway to Kunozan (about 5 min); the shrine and its museum.'), href: 'history/#kunozan', guess: true },
            { tm: '11:30', t: L('表参道の1,159段の石段を、海側へ下りる（登りで約20分）。', 'Walk down the 1,159 steps of the front approach toward the sea (about 20 min going up).'), href: 'see/#nihondaira', guess: true },
            { tm: '12:00', t: L('久能海岸の石垣いちご狩り。農園ごとに予約や支払いの決まりが違う。', 'Stone-wall strawberry picking on the Kuno coast; each farm has its own booking and payment rules.'), href: 'eat/#marutoyo', guess: true },
            { tm: '14:00', t: L('「久能山下」から石田街道線のバスでJR静岡駅南口へ（約33分）。', 'From Kunozan-shita, take the Ishida-kaido line bus to JR Shizuoka south exit (about 33 min).'), href: 'access/#move', guess: true },
          ],
          note: L('バス・ロープウェイ・東照宮をまとめた「久能山セット券」（大人3,000円）がある。石段で下りる場合に向くかどうかは、券の内容を公式で確かめる。', 'A Kunozan set ticket (adults ¥3,000) bundles the bus, ropeway, and shrine. Check its terms to see whether it suits a walk down the steps.'),
          src: [JUSTLINE_NIHONDAIRA, JUSTLINE_ISHIDA, KUNO_TICKET],
        },
        {
          type: 'plan',
          id: 'miho',
          title: L('日曜の半日B：清水港で食べて、船で三保へ', 'Sunday half-day B: lunch at Shimizu Port, then by boat to Miho'),
          dur: L('約5時間・推測', 'About 5 hours, guess'),
          steps: [
            { tm: '10:30', t: L('JRで静岡から清水へ。東口を出てすぐの河岸の市で、まぐろの昼ごはん。', 'JR from Shizuoka to Shimizu. Tuna for lunch at Kashi-no-Ichi, just outside the east exit.'), href: 'eat/#kashinoichi', guess: true },
            { tm: '12:15', t: L('江尻の乗り場から水上バスで三保へ（江尻発は毎時15分、三保まで約15分）。', 'Water bus from Ejiri to Miho (departing at :15 past the hour, about 15 min).'), href: 'see/#cruise', guess: true },
            { tm: '12:40', t: L('御穂神社から「神の道」を歩いて、羽衣の松と三保松原へ。みほしるべで展示を見る。', 'Walk Kami-no-michi from Miho Shrine to the Hagoromo pine and the pine shore; see the exhibits at Mihoshirube.'), href: 'see/#miho', guess: true },
            { tm: '14:30', t: L('三保山の手線のバスで清水駅へ（約25分）。時間があれば、途中でエスパルスドリームプラザに寄る。', 'Miho Yamanote bus back to Shimizu Station (about 25 min), stopping at S-Pulse Dream Plaza if time allows.'), href: 'see/#dreamplaza', guess: true },
          ],
          note: L('JRの静岡〜清水の所要時間と運賃は、公式の数字を確認できなかった。水上バスは天候で運休することがある。', 'We could not confirm official JR times and fares between Shizuoka and Shimizu. The water bus can be cancelled in bad weather.'),
          src: [WATERBUS, JUSTLINE_MIHO],
        },
        {
          type: 'plan',
          id: 'mariko',
          title: L('日曜の半日C：丸子宿で、手しごととろろ汁', 'Sunday half-day C: crafts and grated-yam soup at Mariko'),
          dur: L('約4時間・推測', 'About 4 hours, guess'),
          steps: [
            { tm: '9:30', t: L('JR静岡駅北口のバス乗り場7から中部国道線で「吐月峰駿府匠宿入口」へ（約30分）。', 'Chubu-kokudo bus from JR Shizuoka north-exit stop 7 to Tohoppu Sunpu Takumishuku-iriguchi (about 30 min).'), href: 'culture/#takumishuku' },
            { tm: '10:10', t: L('駿府の工房 匠宿で、竹や染めの体験（予約がすすめられている）。', 'A bamboo or dyeing workshop at Takumishuku (booking recommended).'), href: 'culture/#takumishuku', guess: true },
            { tm: '11:40', t: L('吐月峰柴屋寺の庭園へ。', 'The garden of Saioku-ji.'), href: 'history/#mariko', guess: true },
            { tm: '12:30', t: L('丁子屋でとろろ汁（土日祝は11:00〜15:00が最終注文）。', 'Tororo-jiru at Chojiya (weekend and holiday last orders 11:00–15:00).'), href: 'eat/#chojiya', guess: true },
            { tm: '13:30', t: L('「丸子橋入口」からバスで静岡駅へ。', 'Bus back to Shizuoka Station from Marikobashi-iriguchi.'), guess: true },
          ],
          src: [S('静岡市 駿府匠宿への行き方', 'Shizuoka City: getting to Takumishuku', 'https://call.city.shizuoka.jp/20175'), S('丁子屋 公式', 'Chojiya (official)', 'https://chojiya.info/')],
        },
        {
          type: 'plan',
          id: 'train',
          title: L('帰りの新幹線の前の約1時間', 'About an hour before your train home'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '0:00', t: L('ASTY静岡の駿府楽市（9:00〜21:00）で、お茶、わさび漬け、工芸品。', 'Tea, wasabi-zuke, and crafts at Sunpu Rakuichi in ASTY Shizuoka (9:00–21:00).'), href: 'eat/#rakuichi', guess: true },
            { tm: '0:30', t: L('パルシェの食彩館（9:30〜20:00）で、安倍川もちや黒はんぺん。', 'Abekawa mochi or black hanpen at the Parche food hall (9:30–20:00).'), href: 'eat/#parche', guess: true },
            { tm: '0:45', t: L('東海軒（6:30〜21:00）で駅弁の鯛めしを買って、新幹線へ。', 'Pick up a taimeshi bento at Tokaiken (6:30–21:00) and board.'), href: 'eat/#tokaiken', guess: true },
          ],
        },
      ],
    },
  ],
};
