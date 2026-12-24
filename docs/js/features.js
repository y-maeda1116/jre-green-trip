/**
 * 目的別の特集。既存の PLANS をテーマごとにまとめる。
 * picks は表示順。plan は PLANS の id、point はその特集でのおすすめポイント（カードに表示）。
 * id の存在・重複は scripts/validate-plans.js で検証する。
 */
const FEATURES = [
  {
    id: "rain",
    icon: "☔",
    title: "雨の日でも",
    lead: "屋内で過ごす時間が長いプランです。駅からの移動があるので、傘は忘れずに。",
    picks: [
      { plan: "tokyo-omiya-12", point: "本物の車両が並ぶ屋内の博物館で、夕方までたっぷり過ごせます" },
      { plan: "ueno-tomioka-02", point: "繭倉庫や繰糸所など、建物の中の見学が中心です" },
      { plan: "tokyo-sakura-10", point: "国立歴史民俗博物館は展示が広く、半日いても飽きません" },
      { plan: "ueno-utsunomiya-10", point: "地下の採掘場跡なので、天気に左右されません" },
      { plan: "tokyo-numazu-07", point: "水族館と海鮮のランチを、港のまわりで楽しめます" },
      { plan: "ueno-toro-07", point: "駅から徒歩約5分。屋内の展示で名品の盆栽を見られます" },
      { plan: "tokyo-utsunomiya-08", point: "主役は餃子の食べ比べ。雨でも予定を変えずに済みます" },
      { plan: "ueno-utsunomiya-12", point: "餃子のあとはバーでカクテル。夜は屋内でゆっくり" },
      { plan: "ueno-iwatsuki-02", point: "人形博物館は駅から徒歩約10分。雛めぐりも屋内の展示が中心です" }
    ]
  },
  {
    id: "onsen",
    icon: "♨️",
    title: "温泉・日帰り湯",
    lead: "湯上がりは、グリーン車の座席でひと休み。日帰り入浴の受付時間と休館日は施設ごとに違うので、出かける前に確認してください。",
    picks: [
      { plan: "shinagawa-atami-01", point: "日本一早咲きの梅と日帰り湯を、1日で楽しめます" },
      { plan: "shinjuku-yugawara-02", point: "梅林を歩いたあとに、湯河原温泉で温まります" },
      { plan: "yokohama-yugawara-12", point: "渓流沿いの万葉公園で、足湯と日帰り温泉「惣湯」へ" },
      { plan: "yokohama-atami-11", point: "熱海梅園の紅葉と、海鮮ランチ、温泉の組み合わせです" },
      { plan: "shinagawa-atami-10", point: "涼しくなった秋に、海辺の温泉街をのんびり歩けます" },
      { plan: "tokyo-ito-09", point: "大室山と城ヶ崎海岸を回ったあと、伊東温泉の共同浴場へ" },
      { plan: "shinjuku-takao-01", point: "下山してすぐ、駅の隣で温泉に入れます" },
      { plan: "shinagawa-takao-01", point: "朝から山を歩いて、昼過ぎに温泉で汗を流せます" }
    ]
  },
  {
    id: "family",
    icon: "👨‍👩‍👧",
    title: "子どもと一緒に",
    lead: "乗り物・生き物・広い公園など、子どもが楽しめる行き先を選びました。グリーン車は自由席で、並んで座れないこともあります。",
    picks: [
      { plan: "ueno-yokokawa-08", point: "本物の機関車が並び、園内を走る列車にも乗れます" },
      { plan: "tokyo-omiya-12", point: "大宮駅からニューシャトルで1駅。電車好きの子にぴったりです" },
      { plan: "tokyo-numazu-07", point: "深海の生き物を集めた、めずらしい水族館です" },
      { plan: "shinjuku-tachikawa-10", point: "広い公園で、花を見ながらのびのび遊べます" },
      { plan: "ueno-hitachi-04", point: "青い花の丘が広がる大きな公園で、一日遊べます" },
      { plan: "shinagawa-narita-04", point: "桜の向こうを飛行機が離着陸します" },
      { plan: "shinjuku-okutama-07", point: "駅に近いキャンプ場で川遊び。河原では目を離さずに" },
      { plan: "ueno-nagatoro-05", point: "約20分の舟下りで、渓谷の景色を楽しめます" },
      { plan: "yokohama-yokosuka-12", point: "約45分のクルーズで、大きな艦船を海から見られます" },
      { plan: "yokohama-kurihama-10", point: "フェリーとロープウェーに乗る、乗り物づくしの一日です" },
      { plan: "tokyo-chibazoo-05", point: "つり下げ式のモノレールで動物園へ。中学生以下は入園無料です" },
      { plan: "shinjuku-tamazoo-10", point: "広い丘の動物園へモノレールで。小学生以下は入園無料です" }
    ]
  },
  {
    id: "budget",
    icon: "👛",
    title: "現地予算3,000円まで",
    lead: "現地で使うお金の目安が3,000円以内のプランです。グリーン車に乗るための運賃（乗車券）は別にかかります。",
    picks: [
      { plan: "shinjuku-ninomiya-01", point: "菜の花と富士山の展望台は入園無料。駅から歩けます" },
      { plan: "tokyo-kamakura-02", point: "鎌倉の梅の名所を、駅から歩いて3か所めぐります" },
      { plan: "tokyo-mito-02", point: "101km以上乗って、梅まつりの入園料は500円です" },
      { plan: "yokohama-mito-03", point: "片道約2時間半、グリーン車の時間もたっぷりです" },
      { plan: "shinagawa-kamakura-03", point: "花の公園とお寺で、入園料・拝観料は合わせて900円" },
      { plan: "ueno-koga-03", point: "広い公園に咲く花桃を、午後だけで見に行けます" },
      { plan: "ueno-iwatsuki-02", point: "博物館の観覧料は300円が基本。雛めぐりは無料です" },
      { plan: "ueno-kumagaya-03", point: "駅から徒歩約5分の夜桜。見るだけなら無料です" },
      { plan: "shinjuku-kabe-04", point: "入山料300円で、すり鉢状の斜面を埋めるつつじを一望" },
      { plan: "ueno-hitachi-04", point: "101km以上乗って、ネモフィラの丘は入園料800円です" },
      { plan: "shinagawa-ofuna-05", point: "バラと花菖蒲の公園は入園料400円。片道約40分です" },
      { plan: "tokyo-mito-06", point: "約6,000株のあじさいを無料で見られます" },
      { plan: "ueno-ryugasaki-06", point: "ローカル線に揺られて、名物コロッケの食べ歩き" },
      { plan: "ueno-toro-07", point: "美術館の観覧料は310円。駅から徒歩約5分です" },
      { plan: "shinagawa-zushi-07", point: "由比ヶ浜と逗子海岸、海辺の散歩が主役です" },
      { plan: "yokohama-kamakura-09", point: "片道約30分。銭洗弁財天と佐助稲荷を歩いて回ります" },
      { plan: "ueno-tsuchiura-09", point: "城跡と蔵、湖畔の散歩をゆっくり楽しめます" },
      { plan: "shinjuku-tachikawa-10", point: "入園料450円で、コスモスといちょう並木を楽しめます" },
      { plan: "ueno-maebashi-11", point: "臨江閣は入館無料（2027年3月末まで休館予定）" },
      { plan: "ueno-takahagi-11", point: "片道約2時間45分かけて、渓谷の紅葉へ" }
    ]
  },
  {
    id: "longride",
    icon: "🚃",
    title: "101km以上乗り通す",
    lead: "ふつうに買うSuicaグリーン券なら1,550円になる、101km以上の区間に乗るプランから選びました。特典の券は距離に関係なく1枚なので、長く乗るほどお得です。",
    picks: [
      { plan: "yokohama-mito-03", point: "横浜〜水戸の約2時間30分。サイトで一番長くグリーン車に乗れます" },
      { plan: "ueno-takahagi-11", point: "紅葉の帰りに、水戸から上野までグリーン車で約2時間" },
      { plan: "tokyo-hitachi-04", point: "海の見える駅へ。帰りの水戸〜東京がグリーン車です" },
      { plan: "tokyo-ito-09", point: "帰りは伊東から東京まで、直通のグリーン車で約2時間20分" },
      { plan: "shinagawa-kawazu-02", point: "品川から熱海まで乗り、その先は伊豆急行などで河津へ" },
      { plan: "shinjuku-maebashi-04", point: "新宿から高崎まで乗り、赤城山麓の桜を見に行きます" },
      { plan: "ueno-maebashi-05", point: "春のばら園を歩き、帰りは前橋から上野まで直通で" },
      { plan: "ueno-hitachi-04", point: "ネモフィラの丘の帰りに、勝田から上野まで約2時間10分" },
      { plan: "ueno-nakaminato-08", point: "那珂湊の海鮮の帰りに、勝田から上野まで約2時間10分" },
      { plan: "tokyo-numazu-07", point: "東京から熱海までがグリーン車。その先は普通車で沼津港へ" },
      { plan: "ueno-nikko-08", point: "上野から宇都宮まで乗り、日光線で世界遺産へ" },
      { plan: "ueno-yokokawa-08", point: "上野から高崎まで乗り、碓氷峠のふもとへ" },
      { plan: "ueno-tomioka-02", point: "上野から高崎まで乗り、上信電鉄で富岡製糸場へ" },
      { plan: "ueno-oarai-12", point: "冬の大洗を歩き、帰りは水戸から上野まで乗り通し" },
      { plan: "tokyo-utsunomiya-08", point: "東京から宇都宮へ。午後休でも101km以上乗れます" }
    ]
  },
  {
    id: "flower",
    icon: "🌸",
    title: "季節の花と紅葉",
    lead: "1月の梅から12月の紅葉まで、見頃の早い順に並べました。開花は年によって前後するので、直前に確認してください。",
    picks: [
      { plan: "shinjuku-ninomiya-01", point: "菜の花：例年1月上旬〜中旬" },
      { plan: "shinagawa-atami-01", point: "梅：例年1月2週目ごろ〜3月1週目ごろに梅まつり" },
      { plan: "shinagawa-atami-02", point: "あたみ桜：1月中旬〜2月上旬" },
      { plan: "tokyo-kamakura-02", point: "梅：例年1月下旬〜3月上旬" },
      { plan: "yokohama-soga-02", point: "梅：例年2月1週目ごろ〜2月末ごろに梅まつり" },
      { plan: "shinagawa-kawazu-02", point: "河津桜：例年2月1週目ごろ〜3月1週目ごろに桜まつり" },
      { plan: "shinjuku-ome-03", point: "梅：例年2月下旬〜3月中旬" },
      { plan: "ueno-koga-03", point: "花桃：例年3月3週目ごろ〜3月末に桃まつり" },
      { plan: "ueno-kumagaya-03", point: "桜：例年3月下旬〜4月上旬" },
      { plan: "tokyo-sakura-04", point: "桜：例年3月下旬〜4月中旬" },
      { plan: "shinjuku-shimoyoshida-04", point: "桜と富士山：例年4月上旬〜中旬" },
      { plan: "shinjuku-maebashi-04", point: "桜：例年4月1〜3週目に桜まつり" },
      { plan: "ueno-hitachi-04", point: "ネモフィラ：例年4月中旬〜5月上旬" },
      { plan: "ueno-tatebayashi-04", point: "つつじ：例年4月中旬〜下旬" },
      { plan: "tokyo-ashikaga-04", point: "藤：例年4月中旬〜5月中旬" },
      { plan: "shinjuku-kabe-04", point: "つつじ：例年4月2週目ごろ〜5月1週目ごろにつつじまつり" },
      { plan: "ueno-konosu-05", point: "ポピー：例年5月中旬ごろ" },
      { plan: "ueno-maebashi-05", point: "ばら：例年5月中旬〜6月上旬" },
      { plan: "tokyo-sawara-06", point: "花菖蒲：例年5月4週目ごろ〜6月3週目ごろにあやめ祭り" },
      { plan: "shinagawa-kamakura-06", point: "あじさい：例年6月中旬〜下旬" },
      { plan: "shinjuku-gyoda-07", point: "蓮：例年6月下旬〜7月下旬の午前中" },
      { plan: "shinjuku-tachikawa-10", point: "コスモスは9〜10月、いちょうは例年10月下旬〜11月下旬" },
      { plan: "ueno-kasama-11", point: "菊：例年11月上旬〜下旬" },
      { plan: "ueno-takahagi-11", point: "紅葉：例年11月中旬〜下旬" },
      { plan: "yokohama-atami-11", point: "紅葉：例年11月下旬〜12月上旬" },
      { plan: "shinagawa-kamakura-12", point: "紅葉：例年11月下旬〜12月上旬" }
    ]
  },
  {
    id: "sea",
    icon: "🌊",
    title: "海を見に行く",
    lead: "海辺を歩くプランを集めました。東海道線は、早川駅を過ぎると車窓にも海が広がります。",
    picks: [
      { plan: "yokohama-manazuru-05", point: "岬の先の三ツ石と、静かな港町を歩きます" },
      { plan: "tokyo-ito-09", point: "吊橋の上から、断崖と荒波を見下ろせます" },
      { plan: "yokohama-zushi-05", point: "森戸神社の境内から、海に沈む夕日を眺めます" },
      { plan: "shinagawa-zushi-07", point: "由比ヶ浜と逗子海岸、2つの浜を歩きます" },
      { plan: "yokohama-naruto-06", point: "にぎわう観光地を離れて、九十九里浜でのんびり" },
      { plan: "yokohama-oiso-08", point: "旧吉田茂邸を見学したあと、夕暮れの海辺へ" },
      { plan: "yokohama-kurihama-10", point: "フェリーで東京湾を渡り、鋸山から見下ろします" },
      { plan: "tokyo-kimitsu-09", point: "内房線で浜金谷へ。鋸山と港の海鮮を楽しみます" },
      { plan: "tokyo-ichinomiya-12", point: "空気の澄んだ冬に、釣ヶ崎海岸で太平洋を眺めます" },
      { plan: "ueno-oarai-12", point: "岩場に立つ鳥居と、冬の荒波が主役です" }
    ]
  },
  {
    id: "gourmet",
    icon: "🍽️",
    title: "名物ごはんが目当て",
    lead: "行き先の名物を主役にしたプランです。人気の店は売り切れや早じまいもあるので、営業時間を確認してから出かけましょう。",
    picks: [
      { plan: "ueno-mito-02", point: "茨城の冬の味覚、あんこう鍋" },
      { plan: "ueno-oarai-12", point: "海辺の町で食べるあんこう鍋。旬は11〜3月です" },
      { plan: "tokyo-narita-01", point: "成田山の参道でうなぎ" },
      { plan: "shinjuku-ome-03", point: "多摩川沿いの酒蔵で利き酒" },
      { plan: "shinjuku-takao-06", point: "山の中腹のビアガーデンで乾杯" },
      { plan: "shinjuku-odawara-07", point: "老舗が並ぶ通りで、かまぼこの食べ歩き" },
      { plan: "tokyo-numazu-07", point: "沼津港の海鮮丼" },
      { plan: "ueno-yokokawa-08", point: "碓氷峠のふもとで、峠の釜めし" },
      { plan: "tokyo-utsunomiya-08", point: "いろいろな店の宇都宮餃子を食べ比べ" },
      { plan: "shinjuku-katsunuma-09", point: "ぶどう狩りと、甲州ワインの試飲" },
      { plan: "shinjuku-otsuki-10", point: "富士山のふもとで、熱々のほうとう" },
      { plan: "shinjuku-takasaki-11", point: "大盛りで知られる高崎パスタ" },
      { plan: "yokohama-yokosuka-12", point: "軍港めぐりのあとに、横須賀海軍カレー" },
      { plan: "ueno-nakaminato-08", point: "港の市場で海鮮の昼食" },
      { plan: "ueno-ryugasaki-06", point: "揚げたての龍ケ崎コロッケ" }
    ]
  },
  {
    id: "night",
    icon: "🌇",
    title: "夕日・花火・夜の明かり",
    lead: "日が暮れてからが見どころのプランです。帰りの列車の時刻を先に決めておくと安心です。",
    picks: [
      { plan: "shinagawa-fujisawa-11", point: "江の島の夕日と「湘南の宝石」を続けて見られます" },
      { plan: "tokyo-omiya-12", point: "さいたま新都心の、けやき並木のイルミネーション" },
      { plan: "shinjuku-fujisawa-02", point: "例年2月末までのイルミネーション。夕日を見てから向かえます" },
      { plan: "shinagawa-atami-02", point: "川沿いの早咲き桜がライトアップされます" },
      { plan: "ueno-kumagaya-03", point: "駅から近い、約2kmの桜並木の夜桜" },
      { plan: "yokohama-zushi-05", point: "江の島と富士山の向こうに沈む夕日" },
      { plan: "shinjuku-hiratsuka-07", point: "夜は大きな七夕飾りに明かりがともります" },
      { plan: "yokohama-narita-07", point: "灯りのともった山車が参道を進みます" },
      { plan: "shinagawa-atami-07", point: "砂浜から見上げる海上花火" },
      { plan: "tokyo-tsuchiura-11", point: "全国の花火師が競う、約2万発の花火" }
    ]
  }
];

// Node.js（検証スクリプト・テスト）から読み込めるようにする。ブラウザ側には影響しない。
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FEATURES };
}
