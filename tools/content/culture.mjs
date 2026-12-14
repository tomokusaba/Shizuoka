// 「文化」ページ: 模型の世界首都、駿河の手しごと、お茶のまち、清水の文化
// 出典は静岡市・静岡県、各施設・企業の公式サイト、静岡市観光公式サイト
import { L } from '../lib.mjs';
import { CITY, PREF, S } from './src.mjs';

const VS = (p, ja = '静岡市観光公式サイト', en = 'Shizuoka City tourism site') => S(ja, en, `https://www.visit-shizuoka.com${p}`);
const HOBBY = (p, ja, en) => CITY(`/s2746/${p}`, ja, en);
const TAKUMI = (p, ja, en) => S(ja, en, `https://takumishuku.jp${p}`);

export const culture = {
  title: L('文化', 'Culture'),
  h1: L('プラモデルと、お茶と、駿河の手しごと', 'Plastic models, tea, and the crafts of Suruga'),
  lead: L(
    '静岡市は、自らを「プラモデル製造品出荷額日本一のまち」と紹介し、市のパンフレットの題は「模型の世界首都・静岡」。駅前には、プラモデルのランナー（部品の枠）の形をした記念碑が立つ。模型の前からある駿河の手しごととして、駿府の城下や浅間神社の造営に集まった職人につながる雛具や漆器、竹千筋細工がある。茶問屋の並ぶ茶町もある。ものづくりの好きな人に向けた章。',
    'Shizuoka calls itself "the city with Japan\'s highest plastic-model shipments", and its pamphlet is titled "Shizuoka, the Model Capital of the World". Near the station stand monuments shaped like a model kit\'s runner, the frame that holds the parts. Older crafts of Suruga came first: doll furnishings and lacquerware linked to craftsmen who gathered in the castle town and to build Sengen Shrine, and fine bamboo work. There is also Chamachi, the tea-merchant quarter. A sheet for people who like making things.',
  ),
  fig: {
    no: 5,
    caption: L(
      'プラモデルのランナーの一般的な模式図。部品はゲートでランナーとつながっていて、ここを切り離して組み立てる。静岡市の「プラモニュメント」は、このランナーの形をした記念碑。特定の製品の図面ではない。',
      'A general schematic of a plastic-model runner. Each part is joined to the runner by a gate, which you cut to free it. Shizuoka\'s "Plamonument" monuments take the shape of a runner. This is not the plan of any real product.',
    ),
    copy: {
      title: L('Fig.5 プラモデルのランナーの模式図', 'Fig.5 A plastic-model runner (schematic)'),
      desc: L('角の丸い長方形の枠が十字の桟で4つに分かれ、それぞれに部品が細いゲートでつながっている。左上に枠の記号「A」のタグがある。', 'A rounded rectangular frame divided in four by crossbars, each part joined to it by thin gates. A tag marked "A" sits at the top left.'),
    },
    legend: [
      [502, L('ランナー（部品をつなぐ枠）', 'Runner (the frame holding the parts)')],
      [504, L('ゲート（部品との接点。ここを切る）', 'Gate (where a part joins; cut here)')],
      [506, L('部品', 'Part')],
      [508, L('タグ（ランナーの記号）', 'Tag (the runner\'s letter)')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('季節の祭りは、会期の外', 'The big festivals fall outside the conference'),
      items: [
        L('静岡まつり（大御所花見行列、駿府城公園）は4月初め。2026年は4月3日〜5日だった。', 'The Shizuoka Festival, with its procession of Ieyasu viewing cherry blossoms at Sunpu Castle Park, is in early April (3–5 April in 2026).'),
        L('静岡ホビーショーは5月、ツインメッセ静岡で開かれる。2026年は5月13日〜17日。2027年の日程は未発表。', 'The Shizuoka Hobby Show is in May at Twin Messe Shizuoka (13–17 May in 2026). Dates for 2027 are not yet announced.'),
        L('清水みなと祭りは夏（2026年は7月31日〜8月2日、海上花火大会つき）、大道芸ワールドカップ in 静岡は秋（2026年は10月31日〜11月3日）。', 'The Shimizu Port Festival is in summer (31 July – 2 August in 2026, with fireworks over the water), and the Daidogei World Cup street-performance festival is in autumn (31 October – 3 November in 2026).'),
        L('会期中の26〜28日に公式に案内されている催しは、するがヌーン茶（28日まで）、日本平ロープウェイのスタンプラリー（28日まで）、清水エスパルスのホームゲーム（27日）など。', 'Events officially listed for 26–28 February include Suruga Noon-tea (until the 28th), a stamp rally on the Nihondaira Ropeway (until the 28th), and a Shimizu S-Pulse home game (the 27th).'),
      ],
      src: [CITY('/s9635/s013738.html', '静岡市 静岡まつり', 'Shizuoka City: Shizuoka Festival'), S('静岡ホビーショー', 'Shizuoka Hobby Show', 'https://www.hobby-shizuoka.com/'), S('清水みなと祭り 海上花火大会', 'Shimizu Port Festival fireworks', 'https://minatokappore.jp/hanabi/index.html'), S('大道芸ワールドカップ in 静岡', 'Daidogei World Cup in Shizuoka', 'https://daidogei.com/en/'), S('日本平ロープウェイ 公式', 'Nihondaira Ropeway (official)', 'https://ropeway.shizutetsu.co.jp/')],
    },
  ],
  groups: [
    {
      id: 'model',
      title: L('模型の世界首都', 'Model Capital of the World'),
      lead: L(
        '市のパンフレット「模型の世界首都・静岡」は、経済産業省の2024年の経済構造実態調査をもとに、静岡のプラモデルの出荷額を全国の約8割（83%）としている。タミヤ、青島文化教材社、フジミなどが市内にある（ハセガワは隣の焼津市）。市は、山の木材から木工業、木製模型へと続いた流れを、模型の町の始まりとして説明している。',
        'The city\'s pamphlet, citing METI\'s 2024 Economic Structure Survey, puts Shizuoka\'s share of national plastic-model shipments at about 80% (83%). Tamiya, Aoshima, Fujimi, and others are in the city (Hasegawa is in neighboring Yaizu). The city traces the model industry from mountain timber to woodworking and wooden models.',
      ),
      items: [
        {
          id: 'hobbysquare', reach: 'walk', ll: [34.97106, 138.39086], sched: { closed: [1], closedUnlessHoliday: true }, conf: 'ok',
          name: L('静岡ホビースクエア', 'Shizuoka Hobby Square'), kana: 'しずおかほびーすくえあ',
          body: L('静岡の模型メーカー5社の製品を展示する、市のホビーの情報発信施設。常設展示は無料で、オフィシャルショップもある。JR静岡駅の南口を出てすぐ。', 'The city\'s showcase for its hobby industry, displaying products from five Shizuoka model makers. The permanent exhibition is free, and there is an official shop, just outside JR Shizuoka south exit.'),
          facts: [
            [L('時間', 'Hours'), L('平日11:00〜18:00、土日祝10:00〜18:00。月曜休み（祝日の場合は翌日）', 'Weekdays 11:00–18:00, weekends and holidays 10:00–18:00; closed Mondays (next day if a holiday)')],
            [L('場所', 'Location'), L('駿河区南町18-1 サウスポット静岡3階、JR静岡駅南口から徒歩1分。TEL 054-289-3033', 'South Pot Shizuoka 3F, Minami-cho 18-1, 1 min from JR Shizuoka south exit. +81-54-289-3033')],
          ],
          src: [S('静岡ホビースクエア 公式', 'Shizuoka Hobby Square (official)', 'https://hobbysquare.jp/'), HOBBY('s005063.html', '静岡市 ホビーのまち静岡', 'Shizuoka City: hobby city'), S('静岡市 パンフレット「模型の世界首都・静岡」（PDF）', 'Shizuoka City pamphlet: Model Capital of the World (PDF)', 'https://www.city.shizuoka.lg.jp/documents/4958/2026_01_02.pdf'), VS('/spot/detail_16.html')],
        },
        {
          id: 'plamonument', reach: 'walk', ll: [34.97558, 138.38488], sched: {}, conf: 'ok',
          name: L('プラモニュメント', 'Plamonuments'), kana: 'ぷらもにゅめんと',
          body: L('プラモデルのランナーの形をした記念碑（Fig.5）。2026年9月時点で市内に18基ある。会場の近くでは、城代橋の「家康公甲冑」（No.007）、市役所の郵便ポスト（No.004）、駅の北口（No.005・010）と南口（No.001・002）にある。屋外で、いつでも見られる。', 'Monuments shaped like model-kit runners (Fig.5); 18 stood in the city as of September 2026. Near the venue are Ieyasu\'s armor at Jodaibashi (No.007), a post box at city hall (No.004), and others at the station\'s north exit (No.005, 010) and south exit (No.001, 002). Outdoors and always viewable.'),
          facts: [[L('一覧', 'List'), L('全基の場所は市のページの地図で見られる', 'The city\'s page maps all of them')]],
          src: [HOBBY('s013132.html', '静岡市 プラモニュメント', 'Shizuoka City: Plamonuments'), VS('/spot/detail_455.html', '静岡市観光公式サイト プラモニュメント No.007', 'Shizuoka City tourism site: Plamonument No.007')],
        },
        {
          id: 'tamiya', reach: 'bus', sched: { closed: [0, 6], maybe: true }, conf: 'check',
          name: L('タミヤ 歴史館・ショールーム', 'Tamiya history hall and showroom'), kana: 'たみや',
          body: L('1946年創業のタミヤの本社（駿河区恩田原）にある歴史館とショールーム。見学は予約制で、平日だけ。会期では26日（金）だけが候補になる。', 'The history hall and showroom at Tamiya\'s head office in Ondawara, Suruga-ku (founded 1946). Visits are by reservation on weekdays only, so of the conference days only Friday the 26th is possible.'),
          facts: [
            [L('見学', 'Visiting'), L('月〜金9:00〜16:30、無料、5人まで。2営業日前までに申し込み、1か月先まで予約できる。土日祝は休み', 'Monday to Friday 9:00–16:30, free, up to 5 people. Apply at least 2 business days ahead, up to 1 month ahead. Closed weekends and holidays')],
            [L('注意', 'Note'), L('公式ページに歴史館などの「休館中」の表示があり、見学できる範囲は申し込み時に確かめる', 'The official page shows some areas as "closed"; confirm what you can see when you apply')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口のバス乗り場8から美和大谷線で「競輪場入口」、徒歩8分', 'Bus from JR Shizuoka north-exit stop 8 (Miwa-Oya line) to Keirinjo-iriguchi, then 8 min on foot')],
          ],
          src: [S('タミヤ 本社見学', 'Tamiya: visiting the head office', 'https://www.tamiya.com/japan/company/visit/index.html'), S('タミヤ 会社概要', 'Tamiya: company outline', 'https://www.tamiya.com/japan/company/outline.html')],
        },
        {
          id: 'bandai', reach: 'bus', ll: [34.98988, 138.41182], sched: { unknown: true }, conf: 'check',
          name: L('BANDAI HOBBY CENTER', 'BANDAI HOBBY CENTER'), kana: 'ばんだいほびーせんたー',
          body: L('バンダイスピリッツのプラモデル工場の見学施設。完全予約制。', 'A tour facility at Bandai Spirits\' plastic-model factory, by reservation only.'),
          facts: [
            [L('料金', 'Price'), L('大人2,860円、子ども1,100円（市観光サイト）。見学日と時間は予約ページで確かめる', 'Adults ¥2,860, children ¥1,100 (city tourism site). Check tour days and times when booking')],
            [L('行き方', 'Getting there'), L('JR東静岡駅から徒歩8分。葵区長沼500-15', '8 min on foot from JR Higashi-Shizuoka. Naganuma 500-15, Aoi-ku')],
          ],
          src: [VS('/spot/detail_467.html')],
        },
      ],
    },
    {
      id: 'craft',
      title: L('駿河の手しごと', 'The crafts of Suruga'),
      lead: L('市は、駿河雛具や駿河漆器の発展を、浅間神社の造営などに集まった職人と結びつけて説明している。', 'The city links the growth of Suruga doll furnishings and lacquerware to the craftsmen who gathered for work such as building Sengen Shrine.'),
      items: [
        {
          id: 'takumishuku', reach: 'bus', ll: [34.95372, 138.3336], sched: { closed: [2], closedUnlessHoliday: true }, conf: 'ok',
          name: L('駿府の工房 匠宿', 'Sunpu no Kobo Takumishuku'), kana: 'すんぷのこうぼう たくみしゅく',
          body: L('丸子にある伝統工芸の体験施設。竹、染め、木工、漆、陶芸に加えて、タミヤが監修する模型の体験もある。体験はサイトからの予約がすすめられている。丁子屋や柴屋寺と同じ丸子にある。', 'A traditional-crafts workshop center in Mariko, with bamboo, dyeing, woodwork, lacquer, pottery, and a model-making class supervised by Tamiya. Booking online is recommended. It is in the same Mariko area as Chojiya and Saioku-ji.'),
          facts: [
            [L('時間', 'Hours'), L('9:30〜18:00。火曜休み（祝日の場合は翌平日）、不定休あり', '9:30–18:00; closed Tuesdays (next weekday if a holiday), with irregular closures')],
            [L('2027年2月', 'February 2027'), L('2月2日（火）〜5日（金）は休館と告知されている。26〜28日は開いている見込み', 'Announced closed 2–5 February; open 26–28 by the published rule')],
            [L('行き方', 'Getting there'), L('JR静岡駅北口のバス乗り場7から中部国道線で「吐月峰駿府匠宿入口」、徒歩約5分。TEL 054-256-1521', 'Chubu-kokudo bus from JR Shizuoka north-exit stop 7 to Tohoppu Sunpu Takumishuku-iriguchi, then about 5 min on foot. +81-54-256-1521')],
          ],
          src: [TAKUMI('/hours/', '匠宿 営業時間', 'Takumishuku: hours'), TAKUMI('/experience/', '匠宿 体験', 'Takumishuku: workshops'), CITY('/shisetsu/s0000838.html', '静岡市 駿府匠宿', 'Shizuoka City: Takumishuku')],
        },
        {
          id: 'crafts', conf: 'ok',
          name: L('伝統的工芸品', 'Traditional crafts'), kana: 'でんとうてきこうげいひん',
          body: L('経済産業大臣が指定する伝統的工芸品のうち、静岡県のものは駿河竹千筋細工、駿河雛具、駿河雛人形の3つ。駿河漆器、駿河指物、駿河蒔絵、駿河塗下駄、駿河和染などは県の郷土工芸品に指定されている。', 'Of the traditional crafts designated by the Minister of Economy, Trade and Industry, Shizuoka Prefecture has three: Suruga fine bamboo work, Suruga doll furnishings, and Suruga hina dolls. Suruga lacquerware, joinery, maki-e, lacquered geta, and dyeing are designated prefectural crafts.'),
          facts: [
            [L('国の指定', 'National'), L('駿河竹千筋細工（1976年）、駿河雛具・駿河雛人形（1994年）', 'Suruga fine bamboo work (1976); Suruga doll furnishings and hina dolls (1994)')],
            [L('県の指定', 'Prefectural'), L('駿河漆器、駿河指物、駿河蒔絵、駿河塗下駄、駿河和染など（1980年）', 'Suruga lacquerware, joinery, maki-e, lacquered geta, dyeing, and others (1980)')],
          ],
          src: [PREF('/sangyoshigoto/shokogyoservice/chiikisangyo/1047498/1028518.html', '静岡県 伝統工芸品', 'Shizuoka Prefecture: traditional crafts'), HOBBY('s005050.html', '静岡市 駿河竹千筋細工', 'Shizuoka City: Suruga bamboo work'), HOBBY('s005041.html', '静岡市 駿河雛具', 'Shizuoka City: Suruga doll furnishings'), HOBBY('s005048.html', '静岡市 駿河漆器', 'Shizuoka City: Suruga lacquerware')],
        },
        {
          id: 'dollmuseum', reach: 'town', ll: [34.97988, 138.3791], sched: { unknown: true }, conf: 'check',
          name: L('日本人形博物館・日本招き猫館', 'Japanese Doll Museum and Maneki-neko Museum'), kana: 'にほんにんぎょうはくぶつかん',
          body: L('江戸時代から現代までの人形とおもちゃを集めた博物館。市の観光サイトは、静岡が江戸時代から雛人形・雛道具の町として知られると紹介している。', 'A museum of dolls and toys from the Edo period to today. The city tourism site notes that Shizuoka has been known for hina dolls and their furnishings since the Edo period.'),
          facts: [
            [L('料金', 'Admission'), L('大人600円、中学生〜大学生300円、子ども200円', 'Adults ¥600, junior high to university ¥300, children ¥200')],
            [L('時間', 'Hours'), L('「日曜・祭日は予約制」とだけ公式の紹介にあり、開館時間と休館日は確認できなかった。28日（日）は予約が要る', 'The official listing says only that Sundays and holidays are by reservation; we could not confirm hours or closing days. Sunday the 28th needs a booking')],
            [L('行き方', 'Getting there'), L('静鉄バス「NHK前」から徒歩1分、または会場から歩いて15分ほど。TEL 054-252-3356', '1 min from the NHK-mae bus stop, or about 15 min on foot from the venue. +81-54-252-3356')],
          ],
          src: [VS('/spot/detail_19.html')],
        },
      ],
    },
    {
      id: 'tea',
      title: L('お茶のまち', 'A tea town'),
      lead: L('お茶を飲める店と茶葉の買える店は「食べる」の章に、お茶の基本も同じ章にまとめた。ここでは町としてのお茶を案内する。', 'Places to drink and buy tea, and a tea primer, are on the Eat sheet. Here, tea as part of the town.'),
      items: [
        {
          id: 'chamachi', reach: 'town', ll: [34.97836, 138.374], conf: 'ok',
          name: L('茶町と茶商', 'Chamachi and the tea merchants'), kana: 'ちゃまち',
          body: L('静岡茶市場の周り、北番町・安西・茶町には製茶問屋が集まる。市は、茶の町の発展を清水港からの茶の輸出と結びつけて説明している。静岡茶の始まりは、鎌倉時代に聖一国師が中国から持ち帰った種を安倍川上流の足久保にまいたことで、品種「やぶきた」は1908年に杉山彦三郎が見いだした。', 'Tea wholesalers cluster in Kitabancho, Anzai, and Chamachi around the Shizuoka tea market. The city ties the growth of its tea quarter to tea exports through Shimizu Port. Shizuoka tea began when the priest Shoichi Kokushi sowed seeds brought from China at Ashikubo on the upper Abe River in the Kamakura period; the Yabukita cultivar was found by Sugiyama Hikosaburo in 1908.'),
          facts: [[L('寄る', 'Stop by'), L('茶町KINZABURO（「食べる」の章）でブレンドティーを作れる', 'Blend your own tea at Chamachi KINZABURO (see the Eat sheet)')]],
          src: [S('お茶のまち静岡市 茶商', 'Ochanomachi Shizuoka: tea merchants', 'https://www.ochanomachi-shizuokashi.jp/efforts/teaseller/'), S('お茶のまち静岡市 産地', 'Ochanomachi Shizuoka: production areas', 'https://www.ochanomachi-shizuokashi.jp/efforts/productionarea/')],
        },
        {
          id: 'noontea', sched: {}, conf: 'check',
          name: L('するがヌーン茶', 'Suruga Noon-tea'), kana: 'するがぬーんちゃ',
          body: L('静岡のお茶を使ったアフタヌーンティーを、市内の21の店で出す催し。2026年11月1日から2027年2月28日まで、会期の最終日までやっている。内容と時間は店ごとに違う。', 'An event in which 21 places in the city serve afternoon tea built around Shizuoka tea, from 1 November 2026 to 28 February 2027, so through the last day of the conference weekend. Menus and hours vary by place.'),
          src: [VS('/event/detail_700.html', '静岡市観光公式サイト するがヌーン茶', 'Shizuoka City tourism site: Suruga Noon-tea')],
        },
      ],
    },
    {
      id: 'shimizu-culture',
      title: L('清水のまる子とエスパルス', 'Maruko and S-Pulse in Shimizu'),
      lead: L('清水は、漫画「ちびまる子ちゃん」の舞台で、Jリーグの清水エスパルスの町。', 'Shimizu is the setting of the manga Chibi Maruko-chan and home of the J.League club Shimizu S-Pulse.'),
      items: [
        {
          id: 'maruko', reach: 'far', ll: [35.01071, 138.49287], sched: {}, conf: 'ok',
          name: L('ちびまる子ちゃんランド', 'Chibi Maruko-chan Land'), kana: 'ちびまるこちゃんらんど',
          body: L('作者さくらももこの故郷・清水にある、エスパルスドリームプラザ3階の施設。ドリームプラザは、ちびまる子ちゃんの国内唯一の常設館と紹介している。', 'In Shimizu, the hometown of the author Sakura Momoko, on the 3rd floor of S-Pulse Dream Plaza, which describes it as the only permanent Chibi Maruko-chan venue in Japan.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜20:00（入場19:30まで）、年中無休', '10:00–20:00 (last entry 19:30), open every day')],
            [L('料金', 'Admission'), L('中学生以上1,200円、3歳〜小学生700円', 'Junior high and older ¥1,200, ages 3 to elementary ¥700')],
          ],
          src: [S('ちびまる子ちゃんランド 公式', 'Chibi Maruko-chan Land (official)', 'https://chibimarukochan-land.com/'), S('エスパルスドリームプラザ', 'S-Pulse Dream Plaza', 'https://www.dream-plaza.co.jp/about/')],
        },
        {
          id: 'spulse', reach: 'far', ll: [34.98481, 138.47969], sched: { dates: ['2027-02-26', '2027-02-28'] }, conf: 'check',
          name: L('清水エスパルスのホームゲーム（2月27日）', 'Shimizu S-Pulse home game (27 February)'), kana: 'しみずえすぱるす',
          body: L('カンファレンス当日の27日（土）14:30から、IAIスタジアム日本平で明治安田J1リーグ第23節、サンフレッチェ広島戦がある（クラブ公式）。26日・28日は試合がない。', 'On the conference day, Saturday the 27th at 14:30, S-Pulse host Sanfrecce Hiroshima in round 23 of the Meiji Yasuda J1 League at IAI Stadium Nihondaira (club site). There is no game on the 26th or 28th.'),
          facts: [
            [L('行き方', 'Getting there'), L('JR清水駅から静鉄バスで約20分、「日本平運動公園入口」から徒歩約10分', 'About 20 min by Shizutetsu bus from JR Shimizu to Nihondaira Undokoen-iriguchi, then about 10 min on foot')],
            [L('注意', 'Note'), L('日程と時刻は変わることがある。試合の前後は清水方面のバスが混む見込み', 'Dates and times may change. Buses toward Shimizu will be busy before and after the game')],
          ],
          src: [S('清水エスパルス 試合日程', 'Shimizu S-Pulse fixtures', 'https://www.s-pulse.co.jp/games/2026-27'), VS('/spot/detail_231.html', '静岡市観光公式サイト IAIスタジアム日本平', 'Shizuoka City tourism site: IAI Stadium Nihondaira')],
        },
      ],
    },
  ],
};
