// 「行き方」ページ: 経路、会場、静岡駅、市内の移動、天気、防災と連絡先
// 時刻・運賃・営業時間は変わるので、公式で確認する前提で書く。
import { L } from '../lib.mjs';
import { CITY, PYCON, S } from './src.mjs';

const JL = (p, ja, en) => S(ja, en, `https://www.justline.co.jp${p}`);
const ST = (p, ja, en) => S(ja, en, `https://train.shizutetsu.co.jp${p}`);
const JMA_M = S('気象庁 平年値（静岡、月ごと）', 'JMA normals (Shizuoka, monthly)', 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=50&block_no=47656');
const JMA_D = S('気象庁 平年値（静岡、2月の日ごと）', 'JMA normals (Shizuoka, daily for February)', 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_d.php?prec_no=50&block_no=47656&year=&month=2&day=&view=p1');

export const access = {
  title: L('行き方', 'Access'),
  h1: L('東京からひかりで約1時間、静岡駅から歩いて会場へ', 'About an hour from Tokyo by Hikari, then a walk from Shizuoka Station'),
  lead: L(
    '会場はペガサートの7階で、静鉄の新静岡駅のすぐ隣にある。新幹線で静岡駅に着いたら、北口から地下道と御幸通りを通って歩く。のぞみは静岡に停まらないので、ひかりかこだまに乗る。ここは、迷わないための章だ。',
    'The venue is on the 7th floor of Pegasart, right next to Shizutetsu\'s Shin-Shizuoka Station. From Shizuoka Station on the shinkansen, walk out of the north exit, through the underground passage, and along Miyuki-dori. Nozomi trains do not stop at Shizuoka, so take a Hikari or Kodama. This sheet is meant to keep you from getting lost.',
  ),
  sections: [
    {
      id: 'route',
      title: L('静岡まで', 'Getting to Shizuoka'),
      lead: L('所要時間はPyCon mini Shizuokaの公式の目安。実際のダイヤと運賃は、JR東海で確かめる。', 'Times are the PyCon mini Shizuoka official guidance. Check actual timetables and fares with JR Central.'),
      blocks: [
        {
          type: 'split',
          wide: true,
          left: [
            {
              type: 'flow',
              no: 6,
              steps: [
                { t: L('東京駅', 'Tokyo Station'), s: L('新幹線ひかり約1時間、こだま約1時間30分', 'Hikari about 1 h, Kodama about 1 h 30 min'), end: true },
                { t: L('静岡駅で降りて北口へ', 'Get off at Shizuoka, north exit'), s: L('のぞみは停まらない', 'Nozomi does not stop') },
                { t: L('地下道から御幸通りを新静岡方面へ', 'Through the underpass, along Miyuki-dori toward Shin-Shizuoka'), s: L('徒歩約5〜10分', 'About 5–10 min on foot') },
                { t: L('ペガサート7階', 'Pegasart, 7th floor'), s: L('新静岡駅から徒歩約1分', 'About 1 min from Shin-Shizuoka Station'), end: true, subject: true },
              ],
            },
          ],
          right: [
            {
              type: 'note',
              title: L('新幹線の停車', 'Which shinkansen stops'),
              items: [
                L('静岡駅には、のぞみは停まらない。ひかりは日中1時間に1本程度で、こだまは全列車が停まる（JR東海ツアーズの停車駅表）。ひかりでも通過する列車がある。', 'Nozomi does not stop at Shizuoka. About one Hikari an hour stops in the daytime, and every Kodama stops (JR Central Tours stop table). Some Hikari pass through.'),
                L('2026年3月改正の時刻表では、たとえば東京8:03発のひかり703号が静岡9:07着（64分）、東京7:57発のこだま807号が静岡9:21着（84分）。2027年2月のダイヤは確かめる。', 'In the March 2026 timetable, for example, Hikari 703 leaves Tokyo at 8:03 and reaches Shizuoka at 9:07 (64 min), and Kodama 807 leaves at 7:57 and arrives at 9:21 (84 min). Check the February 2027 timetable.'),
              ],
              src: [S('JR東海ツアーズ 新幹線の停車駅', 'JR Central Tours: shinkansen stops', 'https://travel.jr-central.co.jp/plan/tokushu/shinkansen/station/'), S('JR東海 時刻表', 'JR Central timetables', 'https://global.jr-central.co.jp/en/info/timetable/')],
            },
          ],
        },
        {
          type: 'table',
          text: true,
          caption: L('出発地ごとの目安', 'Rough guide by origin'),
          head: [L('出発地', 'From'), L('経路', 'Route'), L('所要の目安', 'Time')],
          rows: [
            [L('東京', 'Tokyo'), L('新幹線ひかり、またはこだまで静岡へ（PyCon公式）', 'Hikari or Kodama shinkansen to Shizuoka (PyCon official)'), L('ひかり約1時間、こだま約1時間30分', 'Hikari about 1 h, Kodama about 1 h 30 min')],
            [L('新大阪', 'Shin-Osaka'), L('新幹線ひかり、またはこだまで静岡へ（PyCon公式）', 'Hikari or Kodama shinkansen to Shizuoka (PyCon official)'), L('ひかり約2時間、こだま約2時間30分', 'Hikari about 2 h, Kodama about 2 h 30 min')],
            [L('名古屋', 'Nagoya'), L('新幹線で静岡へ。2026年3月改正の時刻表の例では、ひかりで58分、こだまで77分', 'Shinkansen to Shizuoka; in the March 2026 timetable, for example, 58 min by Hikari and 77 min by Kodama'), L('約1〜1.5時間', 'about 1–1.5 h')],
            [L('新宿', 'Shinjuku'), L('高速バス「静岡新宿線」でバスタ新宿から静岡駅前・新静岡へ。予約制、大人2,800〜3,300円。交通系ICカードは使えない', 'Highway bus "Shizuoka–Shinjuku line" from Busta Shinjuku to Shizuoka-ekimae and Shin-Shizuoka. Reservations required, adults ¥2,800–3,300. IC transit cards cannot be used'), L('約3時間20〜40分', 'about 3 h 20–40 min')],
            [L('羽田空港', 'Haneda Airport'), L('京急で品川へ（羽田空港公式で約18分）、新幹線に乗り継ぐ。直通の「静岡羽田空港線」のバスは1日1往復で、羽田第3ターミナル15:55発、新静岡20:02着', 'Keikyu to Shinagawa (about 18 min per the airport site), then the shinkansen. The direct "Shizuoka–Haneda Airport" bus runs once a day each way, leaving Terminal 3 at 15:55 and reaching Shin-Shizuoka at 20:02'), L('鉄道は乗り換え次第', 'depends on connections')],
            [L('成田空港', 'Narita Airport'), L('成田エクスプレスで東京か品川へ出て、新幹線に乗り継ぐ。成田から東京までの所要は公式で確認できなかった。「静岡成田空港線」のバスは運休中', 'Narita Express to Tokyo or Shinagawa, then the shinkansen. We could not confirm the official Narita–Tokyo time. The Shizuoka–Narita bus is suspended'), L('要確認', 'check')],
            [L('富士山静岡空港', 'Mt. Fuji Shizuoka Airport'), L('空港アクセスバス（しずてつジャストライン）で静岡駅・新静岡へ。大人1,200円、予約不要。時刻は公式で確かめる', 'Airport bus (Shizutetsu Justline) to Shizuoka Station and Shin-Shizuoka; adults ¥1,200, no reservation needed. Check times officially'), L('約50分', 'about 50 min')],
          ],
          src: [PYCON('/2027/access', 'PyCon mini Shizuoka 2027 アクセス', 'PyCon mini Shizuoka 2027: access'), JL('/express/transit/shizuoka_shinjuku.html', 'しずてつジャストライン 静岡新宿線', 'Shizutetsu Justline: Shizuoka–Shinjuku line'), JL('/express/transit/haneda_airport.html', 'しずてつジャストライン 静岡羽田空港線', 'Shizutetsu Justline: Shizuoka–Haneda line'), JL('/express/transit/shizuoka_narita.html', 'しずてつジャストライン 静岡成田空港線', 'Shizutetsu Justline: Shizuoka–Narita line'), JL('/faq/', 'しずてつジャストライン よくある質問', 'Shizutetsu Justline: FAQ'), S('羽田空港 電車でのアクセス', 'Haneda Airport: by train', 'https://tokyo-haneda.com/access/train/index.html'), S('成田空港 電車でのアクセス', 'Narita Airport: by train', 'https://www.narita-airport.jp/ja/access/train/'), S('富士山静岡空港 静岡駅へのバス', 'Mt. Fuji Shizuoka Airport: bus to Shizuoka Station', 'https://www.mtfuji-shizuokaairport.jp/access/bus-train/shizuokasta02/')],
        },
      ],
    },
    {
      id: 'venue',
      title: L('会場（ペガサート7階）', 'The venue (Pegasart, 7th floor)'),
      lead: L('ペガサートは、新静岡セノバにつながる複合ビル。地下1階〜3階が店、4〜7階が「B-nest」。', 'Pegasart is a mixed-use building connected to Shin-Shizuoka CENOVA, with shops on B1–3F and "B-nest" on 4–7F.'),
      blocks: [
        {
          type: 'contacts',
          rows: [
            { k: L('会場', 'Venue'), v: L('静岡市コ・クリエーションスペース & B-nest（ペガサート7階）。静岡市葵区御幸町3-21', 'Shizuoka City Co-Creation Space & B-nest (Pegasart 7F), Miyuki-cho 3-21, Aoi-ku, Shizuoka') },
            { k: L('駅から', 'From the station'), v: L('JR静岡駅から徒歩約5分、新静岡駅から約1分（PyCon公式・静岡市）。ペガサート公式はJR静岡駅北口から徒歩10分としている。余裕を見て10分', 'About 5 min on foot from JR Shizuoka and 1 min from Shin-Shizuoka (PyCon and the city). Pegasart\'s own site says 10 min from the north exit, so allow 10') },
            { k: L('B-nest', 'B-nest'), v: L('静岡市産学交流センター（6・7階）と御幸町図書館（4・5階）の愛称。産学交流センターは9:30〜22:00、日曜・祝日・年末年始は休館。TEL 054-275-1655', 'The name for the city\'s Industry-Academia Exchange Center (6–7F) and the Miyukicho Library (4–5F). The center is open 9:30–22:00 and closed Sundays, holidays, and over New Year. +81-54-275-1655') },
            { k: L('コ・クリエーションスペース', 'Co-Creation Space'), v: L('7階の起業・共創の拠点。開館時間は公式サイトで確かめる（取得日に公式サイトへ接続できず、未確認）', 'A 7th-floor hub for startups and co-creation. Check its hours on the official site (we could not reach it on the retrieval date)') },
            { k: L('駐車場', 'Parking'), v: L('ペガサートの駐車場は30分200円、高さ2.1 mまで。B-nestには専用の駐車場がない', 'Pegasart parking ¥200 per 30 min, height limit 2.1 m. B-nest has no parking of its own') },
            { k: L('懇親会', 'Party'), v: L('カンファレンス当日に開かれる。会場は公式サイトで発表予定', 'Held on the conference day; the venue will be announced on the official site') },
          ],
          src: [PYCON('/2027/access', 'PyCon mini Shizuoka 2027 アクセス', 'PyCon mini Shizuoka 2027: access'), S('ペガサート アクセス', 'Pegasart: access', 'https://www.pegasart.com/access/'), S('ペガサート フロア', 'Pegasart: floors', 'https://www.pegasart.com/floor/'), CITY('/shisetsu/s0000842.html', '静岡市 産学交流センター', 'Shizuoka City: Industry-Academia Exchange Center'), S('B-nest 施設案内', 'B-nest: facilities', 'https://www.b-nest.jp/profile/'), S('静岡市コ・クリエーションスペース', 'Shizuoka City Co-Creation Space', 'https://coc-shizuoka.jp/')],
        },
      ],
    },
    {
      id: 'station',
      title: L('静岡駅の北口と南口', 'Shizuoka Station: north and south exits'),
      lead: L('会場へは北口から。登呂や久能山下へのバスは南口から出る。', 'Use the north exit for the venue. Buses to Toro and Kunozan-shita leave from the south exit.'),
      blocks: [
        {
          type: 'split',
          left: [
            {
              type: 'contacts',
              title: L('北口側', 'North side'),
              rows: [
                { k: L('静岡市総合観光案内所', 'Shizuoka City General Tourist Information Center'), v: L('北口。9:00〜17:45、12月29日〜1月1日休み。日本政府観光局の認定案内所で、英語で案内を受けられる。TEL 054-253-1170', 'North exit. 9:00–17:45, closed 29 December – 1 January. A JNTO-certified center with English assistance. +81-54-253-1170') },
                { k: L('会場への道', 'To the venue'), v: L('北口の地下道から、新静岡駅に向かう「H」出入口があり、御幸通りに出る。新静岡駅の改札はセノバの1階', 'The north-exit underpass has an exit "H" toward Shin-Shizuoka, coming up on Miyuki-dori. Shin-Shizuoka\'s ticket gates are on CENOVA\'s 1st floor') },
                { k: L('おもな乗り場', 'Main bus stops'), v: L('7：中部国道線（丸子）。8：美和大谷線。9：安倍線・美和大谷線（浅間神社）。11：日本平線。13：高速バス。14：空港バス', '7: Chubu-kokudo line (Mariko). 8: Miwa-Oya line. 9: Abe and Miwa-Oya lines (Sengen Shrine). 11: Nihondaira line. 13: highway buses. 14: airport bus') },
                { k: L('駅ビル', 'Station buildings'), v: L('パルシェとASTY静岡（おみやげは「食べる」の章）', 'Parche and ASTY Shizuoka (souvenirs are on the Eat sheet)') },
              ],
            },
          ],
          right: [
            {
              type: 'contacts',
              title: L('南口側', 'South side'),
              rows: [
                { k: L('静岡駅観光案内所', 'Shizuoka Station Tourist Information'), v: L('南口。9:00〜17:45（12:00〜13:00は休み）。TEL 054-252-4247', 'South exit. 9:00–17:45 (closed 12:00–13:00). +81-54-252-4247') },
                { k: L('おもな乗り場', 'Main bus stop'), v: L('22：石田街道線（登呂遺跡、久能山下）', '22: Ishida-kaido line (Toro Iseki, Kunozan-shita)') },
                { k: L('荷物預かり', 'Luggage storage'), v: L('SAGAWA 静岡駅南町サービスセンター（駿河区南町5-5、駅から徒歩約4分）。月〜金9:00〜18:00で、土曜は休み。27日（土）は使えない', 'SAGAWA Shizuoka-eki Minami-cho service center (Minami-cho 5-5, about 4 min from the station). Monday to Friday 9:00–18:00, closed Saturdays, so not available on the 27th') },
                { k: L('コインロッカー', 'Coin lockers'), v: L('ASTY静岡の館内図に印がある。場所と料金は公式資料から読み取れなかった', 'Marked on the ASTY Shizuoka floor map; locations and prices could not be read from official material') },
              ],
            },
          ],
        },
        { type: 'src', src: [S('静岡市観光公式サイト 便利情報', 'Shizuoka City tourism site: useful info', 'https://www.visit-shizuoka.com/useful_info/'), CITY('/shisetsu/s0000149.html', '静岡市 総合観光案内所', 'Shizuoka City: General Tourist Information Center'), ST('/station/shin-shizuoka/info', '静岡鉄道 新静岡駅', 'Shizuoka Railway: Shin-Shizuoka Station'), S('静岡市観光公式サイト 手荷物預かり', 'Shizuoka City tourism site: luggage storage', 'https://www.visit-shizuoka.com/recommend'), S('ASTY静岡 フロアガイド', 'ASTY Shizuoka floor guide', 'https://www.asty-shizuoka.co.jp/asty/floorguide/')] },
      ],
    },
    {
      id: 'move',
      title: L('市内の移動', 'Getting around'),
      lead: L('清水方面へは静鉄電車かJR、日本平・久能山・登呂・丸子・三保へは路線バス。', 'Use the Shizutetsu line or JR toward Shimizu, and local buses to Nihondaira, Kunozan, Toro, Mariko, and Miho.'),
      blocks: [
        {
          type: 'table',
          text: true,
          caption: L('おもな行き先と乗り方', 'Main destinations and how to get there'),
          head: [L('行き先', 'To'), L('乗り方', 'How'), L('所要の目安', 'Time')],
          rows: [
            [L('清水（新清水）', 'Shimizu (Shin-Shimizu)'), L('静鉄電車で新静岡から新清水へ、350円。土日祝の日中はほぼ8分おき', 'Shizutetsu line from Shin-Shizuoka to Shin-Shimizu, ¥350, about every 8 min on weekend and holiday daytimes'), L('約23分', 'about 23 min')],
            [L('清水（JR清水）', 'Shimizu (JR Shimizu)'), L('JR東海道線で静岡から清水へ。所要時間と運賃は公式で確認できなかった', 'JR Tokaido Line from Shizuoka to Shimizu; we could not confirm the official time and fare'), L('要確認', 'check')],
            [L('日本平（夢テラス・ロープウェイ）', 'Nihondaira (Yume Terrace, ropeway)'), L('日本平線。新静岡の乗り場5か、JR静岡駅北口の乗り場11から', 'Nihondaira line from Shin-Shizuoka stop 5 or JR Shizuoka north-exit stop 11'), L('約40〜48分', 'about 40–48 min')],
            [L('登呂遺跡・久能山下', 'Toro Iseki, Kunozan-shita'), L('石田街道線。JR静岡駅南口の乗り場22から', 'Ishida-kaido line from JR Shizuoka south-exit stop 22'), L('登呂約10分、久能山下約33分', 'Toro about 10 min, Kunozan-shita about 33 min')],
            [L('静岡浅間神社', 'Shizuoka Sengen Shrine'), L('安倍線か美和大谷線。JR静岡駅北口の乗り場9から「赤鳥居 浅間神社入口」、190円', 'Abe or Miwa-Oya line from JR Shizuoka north-exit stop 9 to Akatorii Sengen-jinja-iriguchi, ¥190'), L('約8分', 'about 8 min')],
            [L('丸子（匠宿・丁子屋）', 'Mariko (Takumishuku, Chojiya)'), L('中部国道線。JR静岡駅北口の乗り場7から', 'Chubu-kokudo line from JR Shizuoka north-exit stop 7'), L('約30分', 'about 30 min')],
            [L('三保松原', 'Miho no Matsubara'), L('三保山の手線。JR清水駅か新清水駅から', 'Miho Yamanote line from JR Shimizu or Shin-Shimizu'), L('約25分＋徒歩', 'about 25 min plus a walk')],
          ],
          note: L('バスの所要は2026年10月改正のダイヤによる。バスの運賃は、浅間神社のほかは公式で確認できなかった。', 'Bus times are from the October 2026 timetables. Apart from Sengen Shrine, we could not confirm bus fares officially.'),
          src: [ST('/ticket', '静岡鉄道 乗車券', 'Shizuoka Railway: tickets'), ST('/timetables/shin-shizuoka/down-satholidays', '静岡鉄道 新静岡駅 土休日時刻表', 'Shizuoka Railway: Shin-Shizuoka weekend timetable'), JL('/wp-content/uploads/2026/10/c45e4f3b7629ed9ac7da99dd5d6dd69a.pdf', 'しずてつジャストライン 日本平線（PDF）', 'Shizutetsu Justline: Nihondaira line (PDF)'), JL('/wp-content/uploads/2026/10/4837efa577d75abc84480ead78a1d7bd.pdf', 'しずてつジャストライン 石田街道線（PDF）', 'Shizutetsu Justline: Ishida-kaido line (PDF)'), JL('/wp-content/uploads/2026/10/7b0975cf41553fed089226558047d169.pdf', 'しずてつジャストライン 丸子線（PDF）', 'Shizutetsu Justline: Mariko line (PDF)'), S('静岡浅間神社 アクセス', 'Shizuoka Sengen Shrine: access', 'http://www.shizuokasengen.net/access.html'), S('静岡市 駿府匠宿への行き方', 'Shizuoka City: getting to Takumishuku', 'https://call.city.shizuoka.jp/20175')],
        },
        {
          type: 'note',
          title: L('ICカード、フリー乗車券、自転車', 'IC cards, day passes, and bikes'),
          items: [
            L('静鉄電車と路線バスでは、Suica・PASMO・ICOCAなど全国の交通系ICカードが使える。高速バスと定期観光バスでは使えない。', 'Suica, PASMO, ICOCA, and other national IC transit cards work on the Shizutetsu line and local buses, but not on highway or sightseeing buses.'),
            L('「電車・バス1日フリー乗車券」は大人800円で、静鉄電車の全線と、日本平線・石田街道線・丸子線・三保山の手線などに乗れる。空港バスと高速バスは対象外。新静岡と新清水の駅窓口で売っている。', 'The "train and bus one-day pass" costs ¥800 for adults and covers the whole Shizutetsu line and buses including the Nihondaira, Ishida-kaido, Mariko, and Miho Yamanote lines, but not the airport or highway buses. Sold at Shin-Shizuoka and Shin-Shimizu station windows.'),
            L('「久能山セット券」は、日本平線のバス、ロープウェイ、久能山東照宮の拝観がセットで、大人3,000円。', 'The "Kunozan set ticket" bundles the Nihondaira bus, the ropeway, and Kunozan Toshogu admission for ¥3,000 (adults).'),
            L('市のシェアサイクル「PULCLE（パルクル）」は電動アシスト自転車で、HELLO CYCLINGのアプリで借りる。2027年1月12日から15分130円（12時間の上限1,500円）。', 'The city\'s PULCLE bike share uses e-assist bikes rented through the HELLO CYCLING app; from 12 January 2027 it costs ¥130 per 15 minutes (capped at ¥1,500 for 12 hours).'),
          ],
          src: [ST('/ticket', '静岡鉄道 乗車券', 'Shizuoka Railway: tickets'), JL('/ticket/dayfree/', 'しずてつジャストライン 1日フリー乗車券', 'Shizutetsu Justline: one-day pass'), JL('/ticket/kunoticket/', 'しずてつジャストライン 久能山セット券', 'Shizutetsu Justline: Kunozan set ticket'), CITY('/s3792/s009055.html', '静岡市 シェアサイクル', 'Shizuoka City: bike share'), S('PULCLE 料金改定', 'PULCLE: fare change', 'https://pulcle.jp/news/575')],
        },
      ],
    },
    {
      id: 'weather',
      title: L('2月下旬の天気', 'Weather in late February'),
      lead: L('気象庁の静岡の平年値（1991〜2020年）。平年値で、予報ではない。', 'JMA normals for Shizuoka (1991–2020). These are averages, not a forecast.'),
      blocks: [
        {
          type: 'table',
          caption: L('静岡の平年値', 'Shizuoka normals'),
          head: [L('期間', 'Period'), L('平均気温', 'Mean'), L('最高', 'High'), L('最低', 'Low'), L('降水量', 'Rain'), L('日照時間', 'Sunshine')],
          rows: [
            [L('2月（月の値）', 'February (month)'), '7.7 ℃', '12.6 ℃', '2.9 ℃', L('105.3 mm', '105.3 mm'), L('187.5 時間', '187.5 h')],
            [L('2月26日', '26 Feb'), '8.8 ℃', '13.5 ℃', '4.2 ℃', L('5.7 mm', '5.7 mm'), L('6.2 時間', '6.2 h')],
            [L('2月27日', '27 Feb'), '8.9 ℃', '13.6 ℃', '4.3 ℃', L('5.9 mm', '5.9 mm'), L('6.1 時間', '6.1 h')],
            [L('2月28日', '28 Feb'), '9.1 ℃', '13.7 ℃', '4.5 ℃', L('6.1 mm', '6.1 mm'), L('6.1 時間', '6.1 h')],
          ],
          note: L('2月に1 mm以上の雨が降る日は、平年で5.8日。朝晩は5 ℃前後まで冷えるので、上着を持っていく。', 'In an average February, 5.8 days see 1 mm of rain or more. Mornings and evenings drop to around 5 ℃, so bring a coat.'),
          src: [JMA_M, JMA_D],
        },
      ],
    },
    {
      id: 'safety',
      title: L('もしものとき', 'In an emergency'),
      lead: L('海に近い三保や用宗、由比へ行く日は、津波の避難の考え方を先に読んでおく。', 'If you head to the coast at Miho, Mochimune, or Yui, read the tsunami guidance first.'),
      blocks: [
        {
          type: 'contacts',
          rows: [
            { k: L('警察・消防と救急', 'Police, fire and ambulance'), v: L('警察 110、消防・救急 119', 'Police 110, fire and ambulance 119') },
            { k: L('Japan Visitor Hotline', 'Japan Visitor Hotline'), v: L('日本政府観光局。050-3816-2787（海外から +81-50-3816-2787）。24時間、英語・中国語・韓国語', 'JNTO. 050-3816-2787 (+81-50-3816-2787 from abroad). 24 hours, in English, Chinese, and Korean') },
            { k: L('静岡市急病センター', 'Shizuoka City Emergency Clinic'), v: L('夜の軽い急病に。19:00〜22:00、年中無休。内科・小児科・外科。葵区柚木1014、TEL 054-261-1111', 'For minor illness at night. 19:00–22:00 every day; internal medicine, pediatrics, surgery. Yunoki 1014, Aoi-ku, +81-54-261-1111') },
            { k: L('津波', 'Tsunami'), v: L('強い揺れ、または弱くても長い揺れを感じたら、警報を待たずに海から離れ、高いところへ逃げる（静岡市）。三保や用宗漁港には津波避難タワーがある', 'If you feel strong shaking, or weak but long shaking, leave the shore for high ground without waiting for a warning (Shizuoka City). Miho and Mochimune port have tsunami evacuation towers') },
            { k: L('南海トラフ地震臨時情報', 'Nankai Trough advisories'), v: L('臨時情報が出たときの市の対応は、市のページにまとまっている。日本平ロープウェイは原則運休する', 'The city\'s response to a Nankai Trough advisory is set out on its page. The Nihondaira Ropeway generally stops running') },
          ],
          src: [S('日本政府観光局 Japan Visitor Hotline', 'JNTO: Japan Visitor Hotline', 'https://www.japan.travel/en/plan/hotline/'), CITY('/shisetsu/s0001126.html', '静岡市 急病センター', 'Shizuoka City: Emergency Clinic'), CITY('/s9352/s012311.html', '静岡市 急病センター（英語）', 'Shizuoka City: Emergency Clinic (English)'), CITY('/s4268/s013068.html', '静岡市 津波からの避難', 'Shizuoka City: tsunami evacuation'), CITY('/s4268/s000362.html', '静岡市 津波避難施設', 'Shizuoka City: tsunami evacuation facilities'), CITY('/s4268/s000361.html', '静岡市 南海トラフ地震臨時情報', 'Shizuoka City: Nankai Trough advisories'), S('日本平ロープウェイ 公式', 'Nihondaira Ropeway (official)', 'https://ropeway.shizutetsu.co.jp/')],
        },
      ],
    },
  ],
};
