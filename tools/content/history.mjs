// 「歴史」ページ: 年表と史跡のデータ。出典は静岡市・静岡県・各施設の公式サイト
import { L } from '../lib.mjs';
import { CITY, PREF, S } from './src.mjs';

const H = (p, ja, en) => CITY(`/s6725/${p}`, ja, en);
const VS = (p, ja = '静岡市観光公式サイト', en = 'Shizuoka City tourism site') => S(ja, en, `https://www.visit-shizuoka.com${p}`);
const PARK = (p, ja, en) => S(ja, en, `https://sumpu-castlepark.com${p}`);
const LIB = (p, ja, en) => S(ja, en, `https://www.tosyokan.pref.shizuoka.jp/contents/history/sisekiannai/${p}`);
const SCMH = (p, ja, en) => S(ja, en, `https://scmh.jp${p}`);
const TOSHOGU = (p, ja, en) => S(ja, en, `https://www.toshogu.or.jp${p}`);
const TORO = (p, ja, en) => S(ja, en, `https://www.shizuoka-toromuseum.jp${p}`);
const HEIWA = (p, ja, en) => S(ja, en, `https://shizuoka-heiwa.jp${p}`);

export const history = {
  title: L('歴史', 'History'),
  h1: L('家康が晩年を過ごした城下町', 'The castle town where Ieyasu spent his last years'),
  lead: L(
    '会場から北へ歩いて10分ほどで、駿府城の堀に着く。徳川家康は少年時代を人質として駿府で過ごし、将軍職を譲ったあとの約10年をここで暮らした。府中が「静岡」と名を改めたのは明治2年（1869）で、最後の将軍・徳川慶喜は約20年をこの町で過ごした。弥生時代の登呂遺跡から、東海道の6つの宿場、清水港まで、主なものを年表と史跡で案内する。資料によって年号が違うものは、両方を並べた。',
    'About ten minutes\' walk north of the venue is the moat of Sunpu Castle. Tokugawa Ieyasu spent his boyhood here as a hostage, and lived here for about ten years after handing over the shogunate. The town of Fuchu was renamed "Shizuoka" in 1869, and Tokugawa Yoshinobu, the last shogun, lived here for some twenty years. This sheet covers the Yayoi-period Toro site, six post towns of the Tokaido, and Shimizu Port, as a timeline and a list of sites. Where sources give different years, we show both.',
  ),
  fig: {
    no: 4,
    caption: L(
      '駿府城の縄張りの模式図。市は駿府城を「輪郭式の平城で、三重の堀に囲まれていた」と説明している。本丸堀は明治29年（1896）に埋められ、天守台は本丸の北西にあった。建物の位置は公園公式の園内マップによる。縮尺どおりではない。',
      'A schematic of the layout of Sunpu Castle. The city describes it as a flatland castle with concentric baileys, ringed by three moats. The inner moat was filled in 1896, and the keep base stood in the northwest of the inner bailey. Building positions follow the park\'s official map. Not to scale.',
    ),
    copy: {
      title: L('Fig.4 駿府城の縄張りの模式図', 'Fig.4 Layout of Sunpu Castle (schematic)'),
      desc: L('三重の四角い堀が入れ子になっている。いちばん内側の本丸堀は埋められている。本丸の北西に天守台、二ノ丸の南東の角に巽櫓と東御門、南西の角に坤櫓がある。右下の矢印は会場の方向。', 'Three square moats nest inside one another; the innermost, around the inner bailey, has been filled in. The keep base is in the northwest of the inner bailey; the Tatsumi turret and the East Gate are at the southeast corner of the second bailey, and the Hitsujisaru turret at its southwest corner. An arrow at lower right points toward the venue.'),
      toVenue: L('会場へ（南東）', 'To the venue (SE)'),
    },
    legend: [
      [402, L('天守台（1610年ごろ完成。1635年に焼失し再建されず）', 'Keep base (completed about 1610; burned in 1635 and never rebuilt)')],
      [404, L('本丸堀（内堀）。明治に埋められ、一部が発掘で見られる', 'Inner moat; filled in the Meiji era, partly visible after excavation')],
      [406, L('二ノ丸堀（中堀）。現存し、公園を囲む', 'Second moat; survives and surrounds the park')],
      [408, L('三ノ丸堀（外堀）。県庁や市民文化会館の辺り', 'Outer moat, around the prefectural office and civic hall')],
      [410, L('巽櫓（1989年に復元）', 'Tatsumi turret (rebuilt 1989)')],
      [412, L('東御門（1996年に復元）', 'East Gate (rebuilt 1996)')],
      [414, L('坤櫓（2014年に復元）', 'Hitsujisaru turret (rebuilt 2014)')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('2027年2月の閉鎖・休館と催し', 'Closures and events in February 2027'),
      items: [
        L('駿府城の天守台の見学ゾーンと発掘情報館は、新しい施設の整備のため2025年12月26日から閉鎖している。公園公式のマップは「令和9年春以降」に天守台の野外展示とガイダンス施設を開くとしている。東御門・巽櫓、坤櫓、紅葉山庭園は2月も開いている。', 'The keep-base viewing zone and the excavation information center at Sunpu Castle have been closed since 26 December 2025 for new facilities; the park map says an outdoor display of the keep base and a guidance center will open "from spring 2027". The East Gate and Tatsumi turret, the Hitsujisaru turret, and Momijiyama Garden are open in February.'),
        L('由比の東海道広重美術館は、2026年6月1日から2027年3月末まで休館している（再開は4月上旬の予定）。由比本陣公園は開いている。', 'The Tokaido Hiroshige Museum of Art in Yui is closed from 1 June 2026 to the end of March 2027 (reopening planned for early April). Yui Honjin Park is open.'),
        L('臨済寺は通常は一般に公開していない。2027年2月の公開予定は見つからなかった。', 'Rinzai-ji is normally closed to the public. We found no opening planned for February 2027.'),
        L('静岡市歴史博物館では、特別展「絵地図と古写真で静岡めぐり」が2027年1月23日から3月7日まで開かれる。27日（土）の16:30からギャラリートークがある。', 'The Shizuoka City Museum of History holds a special exhibition of pictorial maps and old photographs of Shizuoka from 23 January to 7 March 2027, with a gallery talk at 16:30 on Saturday the 27th.'),
      ],
      src: [H('s005253.html', '静岡市 駿府城跡天守台', 'Shizuoka City: Sunpu Castle keep base'), PARK('/enjoy/', '駿府城公園 楽しみ方', 'Sunpu Castle Park: guide'), CITY('/shisetsu/s0000152.html', '静岡市 由比本陣公園', 'Shizuoka City: Yui Honjin Park'), SCMH('/special_exhibition/20270123.html', '静岡市歴史博物館 特別展', 'Museum of History: special exhibition')],
    },
    {
      title: L('年号や記述が資料で違うもの', 'Where sources differ'),
      items: [
        L('駿府城の築城の開始は天正13年（1585）、家康の入城は天正14年（1586）と、公園公式の別々のページにある。', 'Construction of Sunpu Castle began in 1585, and Ieyasu moved in in 1586, according to two different pages of the park\'s official site.'),
        L('本丸堀を埋めた歩兵第34連隊の設置: 明治29年（1896）（市の天守台のページ、公園公式）と、明治30年（1897）（市の通史のページ）。', 'Stationing of the 34th Infantry Regiment, for which the inner moat was filled: 1896 (city keep-base page, park site) or 1897 (city history overview).'),
        L('天守台の大きさ: 慶長期の天守台は約61 m×68 m（市の現場見学会資料。「日本一大きい天守台」とある）と、基底部で東西約63 m×南北約69 m（市の発掘調査パンフレット）。', 'Size of the keep base from the Keicho period: about 61 × 68 m (city site-tour handout, which calls it "the largest keep base in Japan") or about 63 m east–west by 69 m north–south at the base (city excavation pamphlet).'),
        L('天守台の発掘調査の期間: 2016年8月〜2020年3月（市のページ）と、2016年8月〜2019年3月（パンフレット）。', 'Keep-base excavation: August 2016 to March 2020 (city page) or to March 2019 (pamphlet).'),
        L('清水市の誕生は大正13年（1924）2月11日（市域の変遷のページ）。市の通史のページは西暦を1923年と書いている。', 'Shimizu became a city on 11 February 1924 (city page on municipal history); the city history overview gives the Western year as 1923.'),
        L('静岡空襲の日付: 静岡平和資料センターの年表は6月20日、同じセンターは市立病院の慰霊行事を毎年6月19日と書く。夜から未明にかけての空襲だったとみられるが、公式な記述は確認できなかった。', 'Date of the Shizuoka air raid: 20 June in the Shizuoka Peace Museum Center\'s chronology; the same center says the city hospital holds a memorial every 19 June. It appears the raid ran from night into the early hours, but we found no official statement of that.'),
        L('宝台院の拝観: 公式サイトは月曜休みとだけ書くが、市の観光サイトは「土日は予約者のみ」と書く。', 'Visiting Hodai-in: the temple\'s site says only that it closes on Mondays; the city tourism site says weekends are by reservation only.'),
      ],
      src: [PARK('/history/', '駿府城公園 歴史', 'Sunpu Castle Park: history'), PARK('/ieyasu/', '駿府城公園 家康公', 'Sunpu Castle Park: Ieyasu'), H('s012153.html', '静岡市 通史（近代）', 'Shizuoka City: modern history'), S('静岡市 天守台 現場見学会資料（PDF）', 'Shizuoka City: keep-base site tour (PDF)', 'https://www.city.shizuoka.lg.jp/documents/5146/000852671.pdf'), S('静岡市 天守台 発掘調査パンフレット（PDF）', 'Shizuoka City: keep-base excavation pamphlet (PDF)', 'https://www.city.shizuoka.lg.jp/documents/5146/000963936.pdf'), CITY('/s2547/s009053.html', '静岡市 市域の変遷', 'Shizuoka City: municipal history'), HEIWA('/shs/?page_id=9', '静岡平和資料センター 年表', 'Shizuoka Peace Museum Center: chronology')],
    },
  ],
  timeline: {
    title: L('年表', 'Timeline'),
    lead: L('静岡市・静岡県と各史跡の公式ページから、おもな出来事を抜き出した。', 'Key events drawn from the official pages of Shizuoka City, Shizuoka Prefecture, and each site.'),
    rows: [
      { y: L('約1,900年前（弥生時代後期）', 'About 1,900 years ago (late Yayoi period)'), t: L('登呂のムラ。住居と倉庫と広い水田がまとまって見つかり、国の特別史跡になった。', 'The Toro village: dwellings, storehouses, and wide rice paddies found together, now a Special Historic Site.'), src: [H('s012150.html', '静岡市 通史（原始・古代）', 'Shizuoka City: ancient history')] },
      { y: L('奈良・平安時代', 'Nara and Heian periods'), t: L('市域は駿河国の安倍・有度・庵原の3郡に分かれる。駿河国府は安倍郡に置かれ、のちの駿府城の範囲にあったとする説がある。', 'The area is split among three districts of Suruga Province. The provincial capital was in Abe district, and one theory places it within the later Sunpu Castle.'), src: [H('s012150.html', '静岡市 通史（原始・古代）', 'Shizuoka City: ancient history')] },
      { y: L('1338年', '1338'), t: L('今川範国が駿河の守護になり、駿河今川氏が始まる。', 'Imagawa Norikuni becomes military governor of Suruga, founding the Suruga Imagawa line.'), src: [H('p009495.html', '静岡市 今川氏', 'Shizuoka City: the Imagawa')] },
      { y: L('1549〜1560年', '1549–1560'), t: L('竹千代（のちの家康）が今川氏の人質として駿府で過ごす。元服式は浅間神社で行われ、今川義元が烏帽子親を務めたと神社は伝える。', 'Takechiyo, the future Ieyasu, lives in Sunpu as a hostage of the Imagawa. Sengen Shrine says his coming-of-age ceremony was held there with Imagawa Yoshimoto as sponsor.'), src: [PARK('/ieyasu/', '駿府城公園 家康公', 'Sunpu Castle Park: Ieyasu'), S('静岡浅間神社 由緒', 'Shizuoka Sengen Shrine: history', 'http://www.shizuokasengen.net/yuisho.html')] },
      { y: L('1585年（入城は1586年）', '1585 (moved in 1586)'), t: L('家康が駿府城の築城を始める。武田氏の滅亡（1582年）のあと、駿府は家康の五か国領国の拠点になった。', 'Ieyasu begins building Sunpu Castle. After the fall of the Takeda in 1582, Sunpu became the base of his five-province domain.'), src: [PARK('/history/', '駿府城公園 歴史', 'Sunpu Castle Park: history'), H('s012151.html', '静岡市 通史（中世）', 'Shizuoka City: medieval history')] },
      { y: L('1601年', '1601'), t: L('東海道に宿駅が置かれる。いまの市内には丸子・府中・江尻・興津・由比・蒲原の6宿があり、一つの市としては最も多い。', 'Post stations are set up on the Tokaido. Today\'s city contains six of them, Mariko, Fuchu, Ejiri, Okitsu, Yui, and Kambara, the most of any single city.'), src: [H('p009497.html', '静岡市 東海道', 'Shizuoka City: the Tokaido')] },
      { y: L('1605〜1610年', '1605–1610'), t: L('家康は将軍職を譲って大御所となり、1607年に駿府城を天下普請で大きく改修する。1608年に本丸御殿、1610年ごろ天守が完成する。家康は65歳から75歳までの約10年を駿府で過ごした。', 'Ieyasu hands over the shogunate and, as retired shogun, has Sunpu Castle greatly rebuilt by national levy from 1607. The inner palace is completed in 1608 and the keep around 1610. He spends about ten years in Sunpu, from age 65 to 75.'), src: [H('p009496.html', '静岡市 大御所家康', 'Shizuoka City: Ieyasu as retired shogun'), PARK('/history/', '駿府城公園 歴史', 'Sunpu Castle Park: history')] },
      { y: L('1616〜1617年', '1616–1617'), t: L('家康が1616年4月17日に駿府で亡くなり、久能山に葬られる。久能山に東照社が造営される。', 'Ieyasu dies in Sunpu on 17 April 1616 and is buried on Kunozan, where the Toshosha shrine is built.'), src: [TOSHOGU('/about/history.php', '久能山東照宮 歴史', 'Kunozan Toshogu: history')] },
      { y: L('1635年', '1635'), t: L('火災で天守を含む建物の大半が焼け、天守は再建されなかった。', 'A fire destroys most buildings, including the keep, which is never rebuilt.'), src: [H('s005253.html', '静岡市 駿府城跡天守台', 'Shizuoka City: Sunpu Castle keep base')] },
      { y: L('1868年', '1868'), t: L('徳川慶喜が清水湊に着き、宝台院で謹慎する。徳川家達が駿府藩主になる。', 'Tokugawa Yoshinobu lands at Shimizu and is confined at Hodai-in. Tokugawa Iesato becomes lord of the Sunpu domain.'), src: [LIB('siseki_1.html', '静岡県立中央図書館 宝台院', 'Shizuoka Prefectural Library: Hodai-in')] },
      { y: L('1869年', '1869'), t: L('府中藩が静岡藩に改称する。藩が上申した「静・静城・静岡」の3案から、太政官が「静岡」を選んだ。慶喜は紺屋町の旧代官屋敷（いまの浮月楼）に移る。', 'The Fuchu domain is renamed Shizuoka. Of three names the domain proposed, the government chose "Shizuoka". Yoshinobu moves to the former magistrate\'s residence in Konya-machi, now Fugetsuro.'), src: [LIB('siseki_4.html', '静岡県立中央図書館 静岡の由来', 'Shizuoka Prefectural Library: origin of the name'), LIB('siseki_2.html', '静岡県立中央図書館 紺屋町の屋敷', 'Shizuoka Prefectural Library: Konya-machi residence')] },
      { y: L('1889年', '1889'), t: L('旧静岡市が4月1日に市制を施行する。この年に静岡駅が開業し、駅でわさび漬けが売られ始めた（農林水産省）。', 'The old city of Shizuoka is incorporated on 1 April. Shizuoka Station opens the same year, and wasabi-zuke goes on sale there (MAFF).'), src: [CITY('/s2547/s009053.html', '静岡市 市域の変遷', 'Shizuoka City: municipal history'), S('農林水産省 うちの郷土料理「わさび漬け」', 'MAFF regional cuisine: wasabi-zuke', 'https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/36_3_shizuoka.html')] },
      { y: L('1896年（市の通史は1897年）', '1896 (1897 in the city history overview)'), t: L('天守台が崩され、その土で本丸堀が埋められて、陸軍歩兵第34連隊が置かれる。', 'The keep base is torn down, its earth used to fill the inner moat, and the 34th Infantry Regiment is stationed there.'), src: [H('s005253.html', '静岡市 駿府城跡天守台', 'Shizuoka City: Sunpu Castle keep base')] },
      { y: L('1899年', '1899'), t: L('清水港が開港場に指定され、外国貿易が始まる。茶の輸出が港の発展を支えた。', 'Shimizu Port is designated an open port and foreign trade begins; tea exports drove its growth.'), src: [S('国土交通省 清水港湾事務所 清水港の歴史', 'MLIT Shimizu Port Office: history', 'https://www.shimizu.pa.cbr.mlit.go.jp/portdev/shimizu/content-8f328b9aac058484342a9337.html'), S('お茶のまち静岡市 茶商', 'Ochanomachi Shizuoka: tea merchants', 'https://www.ochanomachi-shizuokashi.jp/efforts/teaseller/')] },
      { y: L('1940年1月15日', '15 January 1940'), t: L('静岡大火。県によると5,089戸が焼け、約2万6千人が被災した。', 'The Great Shizuoka Fire. The prefecture records 5,089 homes burned and about 26,000 people affected.'), src: [PREF('/kensei/gyoseikaikaku/rekishibunsho/1046891/1042996.html', '静岡県 静岡大火', 'Shizuoka Prefecture: the 1940 fire')] },
      { y: L('1945年6月', 'June 1945'), t: L('静岡空襲。静岡平和資料センターの年表では約2,000人が亡くなった。清水も7月に空襲と艦砲射撃を受けた。', 'The Shizuoka air raid; the Shizuoka Peace Museum Center\'s chronology gives about 2,000 dead. Shimizu was bombed and shelled from the sea in July.'), src: [HEIWA('/shs/?page_id=9', '静岡平和資料センター 年表', 'Shizuoka Peace Museum Center: chronology')] },
      { y: L('1989〜2014年', '1989–2014'), t: L('巽櫓（1989年）、東御門（1996年）、坤櫓（2014年）が復元される。2012年に駿府城公園と改称。', 'The Tatsumi turret (1989), East Gate (1996), and Hitsujisaru turret (2014) are rebuilt; the park is renamed Sunpu Castle Park in 2012.'), src: [PARK('/history/', '駿府城公園 歴史', 'Sunpu Castle Park: history')] },
      { y: L('2003〜2008年', '2003–2008'), t: L('静岡市と清水市が合併し（2003年）、2005年に政令指定都市になる。2006年に蒲原町、2008年に由比町を編入。', 'Shizuoka and Shimizu merge (2003); the city becomes a designated city in 2005, and absorbs Kambara (2006) and Yui (2008).'), src: [CITY('/s2547/s009053.html', '静岡市 市域の変遷', 'Shizuoka City: municipal history')] },
      { y: L('2010年', '2010'), t: L('久能山東照宮の本殿・石の間・拝殿が国宝に指定される。', 'The main hall, connecting hall, and worship hall of Kunozan Toshogu are designated National Treasures.'), src: [TOSHOGU('/about/history.php', '久能山東照宮 歴史', 'Kunozan Toshogu: history')] },
      { y: L('2013年', '2013'), t: L('「富士山−信仰の対象と芸術の源泉」が世界文化遺産に登録され、三保松原が構成資産に含まれる。', '"Fujisan, sacred place and source of artistic inspiration" is inscribed as World Heritage, with Miho no Matsubara among its components.'), src: [PREF('/kankosports/kanko/mtfuji/1002809/1002802/1020132.html', '静岡県 三保松原', 'Shizuoka Prefecture: Miho no Matsubara')] },
      { y: L('2016〜2020年', '2016–2020'), t: L('駿府城の天守台を発掘調査し、天正期と慶長期の二つの天守台が見つかる。', 'Excavation of the Sunpu Castle keep base finds two keep bases, from the Tensho and Keicho periods.'), src: [H('s005253.html', '静岡市 駿府城跡天守台', 'Shizuoka City: Sunpu Castle keep base')] },
      { y: L('2023年1月', 'January 2023'), t: L('静岡市歴史博物館がグランドオープンする（市の報道発表）。', 'The Shizuoka City Museum of History has its grand opening (city press release).'), src: [S('静岡市 報道発表（共同通信PRワイヤー）', 'Shizuoka City press release (Kyodo PR Wire)', 'https://kyodonewsprwire.jp/release/202301111975')] },
    ],
  },
  groups: [
    {
      id: 'sunpu',
      title: L('駿府の城下町を歩く', 'Walking the castle town of Sunpu'),
      lead: L('会場から歩ける範囲。駿府城公園の東御門までは、会場から北へ10分ほど。', 'All within walking distance; the East Gate of Sunpu Castle Park is about ten minutes north of the venue.'),
      items: [
        {
          id: 'sunpu-castle', reach: 'walk', ll: [34.97738, 138.38486], sched: { closed: [1] }, conf: 'ok',
          name: L('駿府城公園（東御門・巽櫓、坤櫓、紅葉山庭園）', 'Sunpu Castle Park (East Gate and Tatsumi turret, Hitsujisaru turret, Momijiyama Garden)'), kana: 'すんぷじょうこうえん',
          body: L('家康が築き、亡くなった城の跡。輪郭式の平城で、三重の堀に囲まれていた（Fig.4）。いまは本丸と二ノ丸の跡が公園で、公園そのものは無料で歩ける。復元された東御門・巽櫓、坤櫓と、茶室のある紅葉山庭園が有料で公開されている。', 'The site of the castle Ieyasu built and where he died. A flatland castle with concentric baileys ringed by three moats (Fig.4). The inner and second baileys are now a free park; the rebuilt East Gate and Tatsumi turret, the Hitsujisaru turret, and Momijiyama Garden with its tea house are open for a fee.'),
          facts: [
            [L('時間', 'Hours'), L('3施設とも9:00〜16:30（入場は16:00まで）。月曜休み（祝日でも休み）、12月29日〜1月3日休み', 'All three 9:00–16:30 (last entry 16:00). Closed Mondays (including holidays) and 29 December – 3 January')],
            [L('料金', 'Admission'), L('3施設共通券 大人360円・小人120円。東御門・巽櫓200円、坤櫓100円、紅葉山庭園150円', 'Combined ticket adults ¥360, children ¥120; East Gate and Tatsumi turret ¥200, Hitsujisaru turret ¥100, Momijiyama Garden ¥150')],
            [L('行き方', 'Getting there'), L('JR静岡駅から徒歩約15分、新静岡駅から徒歩約12分（公式）。駐車場なし', 'About 15 min on foot from JR Shizuoka, 12 min from Shin-Shizuoka (official). No parking')],
            [L('2027年2月', 'February 2027'), L('天守台の見学ゾーンと発掘情報館は閉鎖中。28日（日）は茶室で落語会がある（抽選、申込は2月18日締切）。', 'The keep-base zone and excavation center are closed. A rakugo performance is held in the tea house on Sunday the 28th (by lottery; applications close 18 February).')],
          ],
          src: [PARK('/access/', '駿府城公園 アクセス', 'Sunpu Castle Park: access'), PARK('/history/', '駿府城公園 歴史', 'Sunpu Castle Park: history'), PARK('/info/archives/3575/', '駿府城公園 お知らせ', 'Sunpu Castle Park: news'), H('s012164.html', '静岡市 駿府城の構造', 'Shizuoka City: structure of Sunpu Castle')],
        },
        {
          id: 'museum', reach: 'walk', ll: [34.97667, 138.38259], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('静岡市歴史博物館', 'Shizuoka City Museum of History'), kana: 'しずおかしれきしはくぶつかん',
          body: L('家康、今川氏、東海道など、静岡の歴史を扱う博物館。建設前の発掘で見つかった戦国時代末期の道と石垣の遺構を、館内にそのまま見せている。1階は無料。', 'A museum of Shizuoka history: Ieyasu, the Imagawa, the Tokaido. The remains of a late-Sengoku road and stone wall found during construction are displayed in place. The ground floor is free.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜18:00。月曜休み（祝日の場合は翌平日）、12月29日〜1月3日休み', '9:00–18:00. Closed Mondays (next weekday if a holiday) and 29 December – 3 January')],
            [L('料金', 'Admission'), L('2〜3階は一般600円（駿府城公園の券を見せると500円）。特別展の観覧料は750円', 'Floors 2–3: adults ¥600 (¥500 with a Sunpu Castle Park ticket). Special exhibition ¥750')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口から徒歩約15分、新静岡駅から徒歩約8分（公式）。駿府城公園の南東の向かい', 'About 15 min on foot from JR Shizuoka north exit, 8 min from Shin-Shizuoka (official), across from the southeast corner of the park')],
            [L('2027年2月', 'February 2027'), L('27日（土）13時台から講座「絵葉書と鳥瞰図からさぐる静岡の近代観光」がある。開始時刻は特別展のページが13:00、講座のページが13:30と違う。', 'A lecture on modern tourism in Shizuoka through postcards and bird\'s-eye maps on Saturday the 27th; the special-exhibition page says it starts at 13:00 and the lecture page says 13:30.')],
          ],
          src: [SCMH('/use_guidance.html', '静岡市歴史博物館 利用案内', 'Museum of History: visitor guide'), SCMH('/access.html', '静岡市歴史博物館 アクセス', 'Museum of History: access'), SCMH('/special_exhibition/20270123.html', '静岡市歴史博物館 特別展', 'Museum of History: special exhibition'), SCMH('/event/talk270227.html', '静岡市歴史博物館 講座', 'Museum of History: lecture')],
        },
        {
          id: 'kencho', reach: 'walk', ll: [34.97511, 138.3843], sched: {}, conf: 'ok',
          name: L('県庁本館・市役所本館と「静岡の由来」碑', 'Prefectural and city hall buildings, and the "Origin of Shizuoka" stone'), kana: 'しずおかのゆらい',
          body: L('市役所本館の前、静岡藩の藩庁があった場所に「静岡の由来」の碑が立つ。明治2年に府中の名を改めるとき、藩が「静・静城・静岡」の3案を出し、太政官が「静岡」を選んだ。並ぶ市役所本館（1934年、ドームの塔がある）と県庁本館（1937年、帝冠様式）は、どちらも市の景観重要建造物。', 'In front of the city hall main building, on the site of the Shizuoka domain office, stands a stone on the origin of the name. When Fuchu was renamed in 1869, the domain proposed three names and the government chose "Shizuoka". The city hall (1934, with a domed tower) and the prefectural office (1937, in the "Imperial Crown" style) are both designated landscape buildings.'),
          facts: [
            [L('見学', 'Visiting'), L('碑と建物の外観は屋外から見られる。建物の中の見学の決まりは確認できなかった', 'The stone and the exteriors can be seen from outside; we could not confirm rules for going inside')],
            [L('行き方', 'Getting there'), L('会場から北西へ歩いてすぐ。バス停「県庁・静岡市役所葵区役所前」の前', 'A short walk northwest of the venue, by the Kencho / Shiyakusho / Aoi Kuyakusho-mae bus stop')],
          ],
          src: [LIB('siseki_4.html', '静岡県立中央図書館 静岡の由来', 'Shizuoka Prefectural Library: origin of the name'), CITY('/s4751/s007920.html', '静岡市 景観重要建造物（市役所本館）', 'Shizuoka City: landscape building (city hall)'), CITY('/s4751/s007922.html', '静岡市 景観重要建造物（県庁本館）', 'Shizuoka City: landscape building (prefectural office)')],
        },
        {
          id: 'fugetsuro', reach: 'walk', ll: [34.97197, 138.38591], sched: { maybe: true }, conf: 'check',
          name: L('浮月楼（徳川慶喜公屋敷跡）', 'Fugetsuro (site of Tokugawa Yoshinobu\'s residence)'), kana: 'ふげつろう',
          body: L('最後の将軍・徳川慶喜が明治2年（1869）から約20年住んだ旧代官屋敷の跡。いまは料亭で、小川治兵衛の作とされる庭園は国の登録名勝。庭園はレストランやカフェの利用者向けと案内されている。', 'The former magistrate\'s residence where Tokugawa Yoshinobu, the last shogun, lived for about twenty years from 1869. Now a restaurant; its garden, attributed to Ogawa Jihei, is a registered Place of Scenic Beauty and is described as for restaurant and cafe guests.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜21:00（夏季休業・年末年始・不定休あり）。土日の庭園の利用条件は公式に記載がない', '10:00–21:00 (summer break, New Year, and irregular closures). Weekend garden access is not stated officially')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口から徒歩約3分（市観光サイト）。葵区紺屋町11-1', 'About 3 min on foot from JR Shizuoka north exit (city tourism site). Konya-machi 11-1')],
          ],
          src: [S('浮月楼 歴史', 'Fugetsuro: history', 'https://fugetsuro.co.jp/about/history/'), LIB('siseki_2.html', '静岡県立中央図書館 紺屋町の屋敷', 'Shizuoka Prefectural Library: Konya-machi residence'), VS('/spot/detail_177.html')],
        },
        {
          id: 'hodaiin', reach: 'walk', ll: [34.97014, 138.38298], sched: { closed: [1], closedUnlessHoliday: true, maybeDow: [0, 6] }, conf: 'check',
          name: L('宝台院', 'Hodai-in Temple'), kana: 'ほうだいいん',
          body: L('家康の側室で2代将軍秀忠の母、西郷局の菩提寺。明治元年（1868）、江戸を離れた慶喜はここで謹慎した。本尊の白本尊阿弥陀如来立像は国の重要文化財。1940年の静岡大火と1945年の空襲で焼け、本堂は1970年の再建。', 'The family temple of Lady Saigo, consort of Ieyasu and mother of the second shogun Hidetada. Yoshinobu was confined here after leaving Edo in 1868. Its white Amida statue is an Important Cultural Property. Burned in the 1940 fire and the 1945 air raid; the main hall was rebuilt in 1970.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:00（入場15:40まで）。月曜休み（祝日の場合は翌平日）', '9:00–16:00 (last entry 15:40). Closed Mondays (next weekday if a holiday)')],
            [L('料金', 'Admission'), L('大人500円、中高生200円、小学生以下無料', 'Adults ¥500, junior and senior high ¥200, younger children free')],
            [L('土日', 'Weekends'), L('市の観光サイトは「土日は予約者のみ」と書く。27日・28日は電話で確かめる（TEL 054-252-1090）', 'The city tourism site says weekends are by reservation only; for the 27th and 28th, call ahead (+81-54-252-1090)')],
            [L('行き方', 'Getting there'), L('JR静岡駅から徒歩約10分。葵区常磐町2-13-2', 'About 10 min on foot from JR Shizuoka. Tokiwa-cho 2-13-2')],
          ],
          src: [S('宝台院 公式', 'Hodai-in (official)', 'https://www.houdaiin.jp/'), S('宝台院 拝観案内', 'Hodai-in: visiting', 'https://www.houdaiin.jp/seeing.html'), VS('/spot/detail_397.html')],
        },
        {
          id: 'heiwa', reach: 'walk', sched: { closed: [1, 2, 3, 4] }, conf: 'ok',
          name: L('静岡平和資料センター', 'Shizuoka Peace Museum Center'), kana: 'しずおかへいわしりょうせんたー',
          body: L('静岡と清水が受けた空襲の記録と、体験した人の証言を展示する、市民団体の施設。静岡は計15回、清水は11回の空襲を受けたと数えている。開館は金・土・日だけで、会期の3日間とも開いている。', 'A citizens\' group\'s center showing records of the air raids on Shizuoka and Shimizu and testimony from survivors. It counts fifteen raids on Shizuoka and eleven on Shimizu. Open only Friday to Sunday, so all three days of the conference weekend.'),
          facts: [
            [L('時間', 'Hours'), L('金・土・日の11:00〜16:00。入館無料', 'Fridays to Sundays 11:00–16:00. Free')],
            [L('行き方', 'Getting there'), L('JR静岡駅から徒歩約10分、新静岡駅から徒歩約5分。葵区伝馬町10-25 中央ビル90の2階', 'About 10 min on foot from JR Shizuoka, 5 min from Shin-Shizuoka. Tenma-cho 10-25, Chuo Building 90, 2F')],
          ],
          src: [HEIWA('/', '静岡平和資料センター 公式', 'Shizuoka Peace Museum Center (official)'), HEIWA('/?page_id=19', '静岡平和資料センター 利用案内', 'Shizuoka Peace Museum Center: visiting')],
        },
        {
          id: 'sengen', reach: 'town', ll: [34.98344, 138.37547], sched: { maybe: true }, conf: 'check',
          name: L('静岡浅間神社', 'Shizuoka Sengen Shrine'), kana: 'しずおかせんげんじんじゃ',
          body: L('神部神社・浅間神社と大歳御祖神社の総称。竹千代（家康）の元服式が行われたと伝わる。社殿は文化元年（1804）から60年余りをかけて造られ、1971年に24棟が国の重要文化財に指定された。公式サイトに「平成の大改修」を実施中とある。', 'The collective name for the Kambe, Sengen, and Ōtoshimioya shrines. Takechiyo (Ieyasu) is said to have had his coming-of-age ceremony here. The halls were built over sixty-odd years from 1804, and 24 were designated Important Cultural Properties in 1971. The shrine\'s site says a major restoration is under way.'),
          facts: [
            [L('時間', 'Hours'), L('参拝時間と料金は公式サイトに記載がない', 'Visiting hours and fees are not given on the official site')],
            [L('行き方', 'Getting there'), L('JR静岡駅のバス乗り場9から安倍線か美和大谷線で約8分、「赤鳥居 浅間神社入口」下車（公式）。会場から歩くと20分ほど', 'About 8 min by bus from JR Shizuoka stop 9 (Abe or Miwa-Oya lines) to Akatorii Sengen-jinja-iriguchi (official); about 20 min on foot from the venue')],
          ],
          src: [S('静岡浅間神社 由緒', 'Shizuoka Sengen Shrine: history', 'http://www.shizuokasengen.net/yuisho.html'), S('静岡浅間神社 アクセス', 'Shizuoka Sengen Shrine: access', 'http://www.shizuokasengen.net/access.html')],
        },
        {
          id: 'rinzaiji', reach: 'town', ll: [34.99321, 138.37576], sched: { dates: ['2027-02-26', '2027-02-27', '2027-02-28'] }, conf: 'ok',
          name: L('臨済寺（通常は非公開）', 'Rinzai-ji (normally closed)'), kana: 'りんざいじ',
          body: L('今川氏ゆかりの寺で、今川義元の軍師・太原雪斎が住職を務めた。雪斎は幼い竹千代の教育係だったとも言われる。国指定名勝の庭園と、重要文化財の本堂がある。通常は一般に公開しておらず、2026年の特別公開は10月の1日だけだった。', 'A temple of the Imagawa, where Taigen Sessai, Yoshimoto\'s strategist, was abbot; Sessai is also said to have tutored the young Takechiyo. It has a nationally designated scenic garden and an Important Cultural Property main hall. It is normally closed; in 2026 it opened for one day in October.'),
          facts: [
            [L('2027年2月', 'February 2027'), L('公開の予定は見つからなかった。○△×は「非公開」として×にしている', 'No opening was found; the marks show it as closed')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口のバス乗り場16から中原池ヶ谷線で「臨済寺前」、徒歩5分', 'Bus from JR Shizuoka north-exit stop 16 (Nakahara-Ikegaya line) to Rinzaiji-mae, then 5 min on foot')],
          ],
          src: [H('p009495.html', '静岡市 今川氏', 'Shizuoka City: the Imagawa'), S('静岡市 特別公開（PDF）', 'Shizuoka City: special opening (PDF)', 'https://www.city.shizuoka.lg.jp/documents/59340/202609240081.pdf'), VS('/spot/detail_464.html')],
        },
      ],
    },
    {
      id: 'ancient',
      title: L('登呂と久能山', 'Toro and Kunozan'),
      lead: L('弥生時代のムラと、家康が最初に葬られた山。どちらも会場からバスで行く。', 'A Yayoi village and the mountain where Ieyasu was first buried, both reached by bus.'),
      items: [
        {
          id: 'toro', reach: 'bus', ll: [34.95691, 138.40719], sched: { closed: [1], closedUnlessHoliday: true, afterHoliday: true }, conf: 'ok',
          name: L('登呂遺跡と静岡市立登呂博物館', 'Toro Site and Toro Museum'), kana: 'とろいせき',
          body: L('弥生時代後期の水田と集落の遺跡。1943年に見つかり、戦後の1947〜50年の発掘で知られるようになった。1952年に国の特別史跡に指定され、出土品775点は2016年に重要文化財になった。遺跡公園には住居や倉庫が復元されている。', 'Late Yayoi rice paddies and a settlement, found in 1943 and made famous by the excavations of 1947–50. Designated a Special Historic Site in 1952; 775 finds became Important Cultural Properties in 2016. Dwellings and storehouses are reconstructed in the park.'),
          facts: [
            [L('時間', 'Hours'), L('博物館9:00〜16:30。月曜休み（祝日の場合は翌日）、祝日の翌日休み。遺跡公園は24時間、無料', 'Museum 9:00–16:30; closed Mondays (next day if a holiday) and the day after a holiday. The site park is open at all hours, free')],
            [L('料金', 'Admission'), L('2階の展示は一般300円', '2F exhibition: adults ¥300')],
            [L('行き方', 'Getting there'), L('JR静岡駅南口のバス乗り場22から石田街道線で「登呂遺跡」まで約10分（公式）', 'About 10 min by bus from JR Shizuoka south-exit stop 22 (Ishida-kaido line) to Toro Iseki (official)')],
          ],
          src: [TORO('/guide/admission/', '登呂博物館 利用案内', 'Toro Museum: admission'), TORO('/guide/access/', '登呂博物館 アクセス', 'Toro Museum: access'), TORO('/toro-site/history/', '登呂博物館 登呂遺跡の歴史', 'Toro Museum: history of the site'), H('s005190.html', '静岡市 登呂遺跡出土品', 'Shizuoka City: Toro finds')],
        },
        {
          id: 'kunozan', reach: 'far', ll: [34.96479, 138.4676], sched: {}, conf: 'ok',
          name: L('久能山東照宮と久能山東照宮博物館', 'Kunozan Toshogu and its museum'), kana: 'くのうざんとうしょうぐう',
          body: L('家康は元和2年（1616）に駿府で亡くなり、まず久能山に葬られた。社殿（本殿・石の間・拝殿）は2010年に国宝に指定された。日本平からロープウェイで渡るか、海側の麓から1,159段の石段を登って行く（Fig.3、「観る」の章）。博物館には家康の遺品などがある。', 'Ieyasu died in Sunpu in 1616 and was first buried on Kunozan. Its main hall, connecting hall, and worship hall were designated National Treasures in 2010. You reach it by ropeway from Nihondaira or by climbing 1,159 stone steps from the seaward foot (Fig.3, on the See sheet). The museum holds Ieyasu\'s belongings.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜17:00、年中無休（最終入場は閉門の10分前）。博物館も9:00〜17:00（最終入館16:45）', '9:00–17:00, open every day (last entry 10 min before closing). Museum 9:00–17:00 (last entry 16:45)')],
            [L('料金', 'Admission'), L('社殿 大人700円、博物館600円、共通券1,200円', 'Shrine adults ¥700, museum ¥600, combined ¥1,200')],
            [L('行き方', 'Getting there'), L('JR静岡駅からバスで「日本平ロープウェイ」まで約45分、710円。ロープウェイは往復1,250円（公式）', 'About 45 min by bus from JR Shizuoka to Nihondaira Ropeway (¥710); ropeway return ¥1,250 (official)')],
          ],
          src: [TOSHOGU('/about/history.php', '久能山東照宮 歴史', 'Kunozan Toshogu: history'), TOSHOGU('/access/', '久能山東照宮 アクセス', 'Kunozan Toshogu: access'), TOSHOGU('/worship/fees', '久能山東照宮 拝観料', 'Kunozan Toshogu: fees'), TOSHOGU('/kt_museum/guide/', '久能山東照宮博物館 利用案内', 'Kunozan Toshogu Museum: guide')],
        },
      ],
    },
    {
      id: 'tokaido',
      title: L('東海道の宿場', 'Post towns of the Tokaido'),
      lead: L('いまの静岡市には、東海道の宿場が6つある。会場の辺りは府中宿。西の丸子と、東の興津・由比へは電車かバスで行く。', 'Six Tokaido post towns lie in today\'s city. The venue area was Fuchu; Mariko to the west and Okitsu and Yui to the east are reached by train or bus.'),
      items: [
        {
          id: 'mariko', reach: 'bus', ll: [34.95587, 138.33247], sched: { unknown: true }, conf: 'check',
          name: L('丸子宿と吐月峰柴屋寺', 'Mariko-juku and Saioku-ji'), kana: 'まりこしゅく',
          body: L('東海道の20番目の宿場。広重の「鞠子」に描かれたとろろ汁の丁子屋が、いまも店を開けている（「食べる」の章）。近くの吐月峰柴屋寺は、今川氏に仕えた連歌師・宗長ゆかりの寺で、借景の庭園は国の名勝・史跡。', 'The 20th post town of the Tokaido. Chojiya, the grated-yam soup shop in Hiroshige\'s print of Mariko, is still open (see the Eat sheet). Nearby Saioku-ji is linked to Socho, a linked-verse poet who served the Imagawa; its borrowed-scenery garden is a national Place of Scenic Beauty and Historic Site.'),
          facts: [
            [L('柴屋寺', 'Saioku-ji'), L('拝観料 大人400円・小人200円。拝観時間は公式に確認できなかった。TEL 054-259-3686', 'Adults ¥400, children ¥200. Hours could not be confirmed. +81-54-259-3686')],
            [L('行き方', 'Getting there'), L('JR静岡駅から中部国道線のバスで「吐月峰駿府匠宿入口」下車、徒歩10分', 'Chubu-kokudo line bus from JR Shizuoka to Tohoppu Sunpu Takumishuku-iriguchi, then 10 min on foot')],
          ],
          src: [VS('/spot/detail_176.html'), H('p009497.html', '静岡市 東海道', 'Shizuoka City: the Tokaido')],
        },
        {
          id: 'seikenji', reach: 'far', ll: [35.0469, 138.51304], sched: { unknown: true }, conf: 'check',
          name: L('清見寺（興津）', 'Seiken-ji (Okitsu)'), kana: 'せいけんじ',
          body: L('興津宿にある古い寺で、朝鮮通信使ゆかりの寺として国の史跡。庭園は国の名勝。寺の公式サイトは、家康が幼いころここで太原和尚（雪斎）の教育を受けたと書いている。', 'An old temple at the Okitsu post town, a national Historic Site for its links with the Korean embassies of the Edo period, with a garden that is a Place of Scenic Beauty. The temple\'s site says Ieyasu was taught here as a boy by Abbot Taigen (Sessai).'),
          facts: [
            [L('料金', 'Admission'), L('大人300円。拝観時間は公式サイトに記載がない。TEL 054-369-0028', 'Adults ¥300. Hours are not given on the official site. +81-54-369-0028')],
            [L('行き方', 'Getting there'), L('JR興津駅から徒歩約15分', 'About 15 min on foot from JR Okitsu Station')],
          ],
          src: [S('清見寺 公式', 'Seiken-ji (official)', 'http://seikenji.com/history.html'), VS('/spot/detail_396.html')],
        },
        {
          id: 'zagyoso', reach: 'far', ll: [35.04655, 138.51127], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('興津坐漁荘記念館', 'Okitsu Zagyoso Memorial House'), kana: 'おきつざぎょそう',
          body: L('元老・西園寺公望の別荘を復元した建物で、政治家が意見を聞きに通った「興津詣」の舞台。京風の数寄屋造り。清見寺のすぐ近く。', 'A reconstruction of the villa of the elder statesman Saionji Kinmochi, where politicians came to consult him ("the Okitsu pilgrimage"). Kyoto-style sukiya architecture, close to Seiken-ji.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜16:00。月曜休み（祝日の場合は翌平日）。無料', '10:00–16:00; closed Mondays (next weekday if a holiday). Free')],
            [L('行き方', 'Getting there'), L('JR興津駅から徒歩約15分', 'About 15 min on foot from JR Okitsu Station')],
          ],
          src: [VS('/spot/detail_352.html')],
        },
        {
          id: 'yui', reach: 'far', sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('由比本陣公園', 'Yui Honjin Park'), kana: 'ゆいほんじんこうえん',
          body: L('由比宿の本陣の跡の公園。明治天皇が立ち寄った御幸亭と表門が残る。園内の東海道広重美術館は2027年3月末まで休館中。由比漁港の桜えびと組み合わせて行ける（「食べる」の章）。', 'A park on the site of the main inn of the Yui post town, with the Miyuki-tei pavilion visited by Emperor Meiji and the front gate. The Tokaido Hiroshige Museum inside is closed until the end of March 2027. Combine with sakura shrimp at Yui port (see the Eat sheet).'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜17:00。月曜休み（祝日の場合は翌平日）。園内は無料、御幸亭は150円', '9:00–17:00; closed Mondays (next weekday if a holiday). Free; Miyuki-tei ¥150')],
            [L('行き方', 'Getting there'), L('JR由比駅から徒歩25分（タクシー5分）', '25 min on foot from JR Yui Station (5 min by taxi)')],
          ],
          src: [CITY('/shisetsu/s0000152.html', '静岡市 由比本陣公園', 'Shizuoka City: Yui Honjin Park')],
        },
      ],
    },
    {
      id: 'shimizu',
      title: L('清水港と次郎長', 'Shimizu Port and Jirocho'),
      lead: L('明治に開港した清水港の周り。会場からはJRか静鉄で清水へ出て、バスか徒歩。', 'Around Shimizu Port, opened to foreign trade in the Meiji era. Take JR or the Shizutetsu line to Shimizu, then a bus or a walk.'),
      items: [
        {
          id: 'jirocho', reach: 'far', ll: [35.0059, 138.49055], sched: { closed: [2], closedUnlessHoliday: true }, conf: 'ok',
          name: L('清水次郎長生家', 'Shimizu no Jirocho\'s birthplace'), kana: 'しみずのじろちょうせいか',
          body: L('清水の侠客・清水次郎長（1820〜1893年）が生まれた家。建物は国の登録有形文化財。', 'The house where Shimizu no Jirocho (1820–1893), the famous boss of Shimizu, was born. A registered Tangible Cultural Property.'),
          facts: [
            [L('時間', 'Hours'), L('平日10:00〜16:00、土日祝10:00〜17:00。火曜休み（祝日の場合は翌平日）', 'Weekdays 10:00–16:00, weekends and holidays 10:00–17:00; closed Tuesdays (next weekday if a holiday)')],
            [L('行き方', 'Getting there'), L('JR清水駅西口のバス乗り場3から三保山の手線で「港橋」、徒歩5分', 'Bus from JR Shimizu west-exit stop 3 (Miho Yamanote line) to Minatobashi, then 5 min on foot')],
          ],
          src: [CITY('/shisetsu/s0001112.html', '静岡市 清水次郎長生家', 'Shizuoka City: Jirocho\'s birthplace')],
        },
        {
          id: 'baiinji', reach: 'far', ll: [35.00472, 138.48679], sched: { unknown: true }, conf: 'check',
          name: L('梅蔭禅寺（次郎長の墓）', 'Baiin-ji (Jirocho\'s grave)'), kana: 'ばいいんぜんじ',
          body: L('次郎長と子分の大政・小政の墓、次郎長の銅像、次郎長資料館がある寺。', 'A temple with the graves of Jirocho and his men Omasa and Komasa, a bronze statue, and a small Jirocho museum.'),
          facts: [
            [L('料金', 'Admission'), L('300円（資料館と墓）。拝観時間は公式に確認できなかった', '¥300 (museum and graves). Hours could not be confirmed')],
            [L('行き方', 'Getting there'), L('JR清水駅から山原梅蔭寺線のバスで「梅蔭寺」まで約10分', 'About 10 min by bus from JR Shimizu (Yanbara-Baiinji line) to Baiinji')],
          ],
          src: [VS('/spot/detail_178.html')],
        },
        {
          id: 'telpher', reach: 'far', sched: {}, conf: 'ok',
          name: L('清水港テルファー', 'Shimizu Port telpher crane'), kana: 'しみずこうてるふぁー',
          body: L('昭和3年（1928）にできた鉄骨の荷役クレーン。国鉄清水港線の清水港駅で木材の積み込みに使われ、1971年まで43年間動いた。市の景観重要建造物。屋外で、いつでも見られる。', 'A steel cargo crane built in 1928, used to load timber at Shimizu-ko Station on the national railway\'s Shimizu Port Line until 1971, 43 years in all. A designated landscape structure, outdoors and always viewable.'),
          facts: [
            [L('行き方', 'Getting there'), L('静鉄の新清水駅から徒歩11分', '11 min on foot from Shizutetsu Shin-Shimizu Station')],
          ],
          src: [CITY('/s4751/s007921.html', '静岡市 景観重要建造物（テルファー）', 'Shizuoka City: landscape structure (telpher)'), VS('/spot/detail_376.html')],
        },
      ],
    },
  ],
};
