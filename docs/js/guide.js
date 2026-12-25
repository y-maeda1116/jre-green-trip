"use strict";

// 乗り方ガイドの本文。内容は GUIDE_SOURCES のページで確認したもの
const GUIDE_SECTIONS = [
  {
    title: "どの席に座る？",
    lead: "普通列車のグリーン車は2階建てで、席は3種類あります。どこに座っても料金は同じです。",
    head: ["席", "特徴", "こんなときに"],
    rows: [
      ["2階席", "見晴らしがよく、一番人気。頭上の荷物棚はありません", "景色を楽しみたい"],
      ["1階席", "揺れが少なめで落ち着く。目線はホームの高さ。頭上の荷物棚はありません", "静かに休みたい"],
      ["平屋席", "車両の端にある少人数の区画。頭上に荷物棚があり、階段もありません", "荷物が多い、足腰に不安がある"]
    ],
    note: "2階席が埋まっていても、1階席や平屋席が空いていることがあります。座席は回転式のリクライニングシートです。"
  },
  {
    title: "海が見えるのはどちら側？",
    lead: "東海道線の下り（熱海方面）は、進行方向の左側が海側です。小田原の次の早川駅を過ぎると真鶴駅のあたりまで、トンネルの合間に相模湾が見えます。帰りの上りでは右側になります。",
    note: "東京から熱海まで乗るなら、行きは左側の2階席がおすすめです。"
  },
  {
    title: "コンセントとWi-Fiがある路線は？",
    lead: "車両によって違います。スマートフォンの充電や仕事をしたい人は、路線を選ぶ目安にしてください。",
    head: ["路線", "コンセント", "無料Wi-Fi"],
    rows: [
      ["横須賀線・総武快速線（房総・成田方面の直通も）", "あり", "あり"],
      ["中央線快速・青梅線", "あり", "あり"],
      ["東海道線・伊東線", "なし", "なし"],
      ["宇都宮線・高崎線・湘南新宿ライン", "なし", "なし"],
      ["常磐線", "なし", "なし"]
    ],
    note: "コンセントは座席のひじ掛けにあります。グリーン券の受け取りと座席の登録にはモバイルSuicaを使うので、コンセントのない路線では充電を済ませてから乗りましょう。"
  },
  {
    title: "混み具合を知るには？",
    lead: "全席自由席で、予約はできません。乗る列車の混み具合は「JR東日本アプリ」で確かめるのが確実です。運行状況から路線を選び、列車の走行位置を開くと、走行中の列車のグリーン車の混雑度が3段階で出ます。乗る前に計画を立てるときは、次の傾向も参考にしてください。",
    head: ["時間帯", "混み方の傾向（参考）"],
    rows: [
      ["平日の朝（7〜9時ごろ）", "都心へ向かう列車が混み、満席になることも"],
      ["平日の昼（10〜15時ごろ）", "比較的すいている。午後休の出発にぴったり"],
      ["平日の夕方〜夜（17〜20時ごろ）", "都心から郊外へ向かう列車が混む。都心へ戻る列車は比較的すいている"],
      ["土休日・行楽シーズン", "観光客が増える。花火や祭りの帰りは満席に注意"]
    ],
    note: "座りたいときは、始発駅から乗るか、1本見送って早めに並ぶのが確実です。時間帯ごとの傾向は公式の資料が見つからず、2020年ごろの個人の調査などをもとにしています。"
  },
  {
    title: "遠くまで直通する時間帯は？",
    lead: "同じ路線でも、時間帯によってはグリーン車のない列車への乗り換えが必要です。1枚の券を長く使うなら、直通する列車がある方向と時間を選びましょう。",
    head: ["区間", "直通グリーン車の目安"],
    rows: [
      ["上野 → 水戸・勝田", "朝7時すぎまでと、14時すぎ以降。その間は土浦から先がグリーン車なし"],
      ["水戸 → 上野", "朝9時すぎまでと、15時半ごろ以降"],
      ["上野・東京 ↔ 前橋", "前橋行きは深夜だけ。前橋発は朝と、16時13分・18時15分・19時13分ごろ"],
      ["東京 ↔ 伊東", "伊東行きは15時すぎ以降の数本。伊東発は朝1本と、17時45分・18時44分・20時5分ごろ"],
      ["東京 ↔ 上総一ノ宮", "下りは朝8〜9時台と、14時台後半以降。上りは朝、10〜11時台、16時すぎ以降"],
      ["東京 ↔ 成田", "昼間は1時間に1本ほど。東京発は毎時15分ごろ、成田発は毎時15分ごろ"],
      ["横浜 → 久里浜", "昼間は1時間に1本ほど。ほかは逗子どまり"],
      ["大月 → 新宿・東京", "早朝〜朝7時台と、11時ごろ以降に1時間に1本ほど"]
    ],
    note: "2026年10〜12月の時刻表で見た目安です。平日と土休日で時間帯はほぼ同じですが、発車時刻が数分違うことがあります。2027年3月13日にダイヤ改正があるので、乗る前に当日の時刻表で確認してください。"
  },
  {
    title: "乗ってから降りるまで",
    steps: [
      "グリーン車は基本的に4号車と5号車。ホームの表示で乗車位置を確かめる",
      "ランプが赤の席は空席、緑は使用中。赤い席に座って、スマートフォンをタッチする",
      "テーブルとドリンクホルダーを出して、ゆっくり過ごす。トイレもグリーン車にある",
      "飲み物やお菓子の車内販売は、時間帯や区間によって来ないことも。ほしいものは乗る前に買っておくと安心",
      "指定した駅より手前で降りるときは、もう一度タッチしてランプを赤に戻す"
    ],
    note: "乗り継ぎのしかたや、満席だったときの手続きは「利用ルール」のページにまとめています。"
  }
];

const GUIDE_SOURCES = [
  { label: "JR東日本のおでかけサイト「普通列車グリーン車の乗り方・買い方」", url: "https://media.jreast.co.jp/articles/420" },
  { label: "乗りものニュース「2階席・1階席・平屋席のアンケート」", url: "https://trafficnews.jp/post/94546/2" },
  { label: "グリーン車の設備と車内販売（2026年版）", url: "https://www.kzlifelog.com/seishun18/jre-local-greencar-2026" },
  { label: "JR東日本アプリ公式X「グリーン車の混雑情報」", url: "https://x.com/JREastApps/status/1798633030183223557" },
  { label: "Yahoo!路線情報「グリーン車のリアルタイム混雑情報」", url: "https://blog-transit.yahoo.co.jp/info/20260326_green-car-crowding.html" },
  { label: "グリーン車の混雑の早見表（2020年）", url: "https://takumick.com/jreastgreencar-konzatsu" },
  { label: "駅探「上野駅 常磐線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/181-0/d1" },
  { label: "駅探「水戸駅 常磐線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/181-29/d1" },
  { label: "駅探「前橋駅 両毛線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/109-1/d1" },
  { label: "マイナビニュース「高崎線・両毛線直通列車の減便」", url: "https://news.mynavi.jp/article/20221231-2551097/" },
  { label: "駅探「伊東駅 伊東線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/45-5/d1" },
  { label: "駅探「東京駅 東海道線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/149-0/d1" },
  { label: "駅探「東京駅 総武線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/120-22/d1" },
  { label: "駅探「上総一ノ宮駅 外房線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/129-12/d1" },
  { label: "駅探「横浜駅 横須賀線の時刻表」", url: "https://ekitan.com/timetable/railway/line-station/164-5/d2" },
  { label: "NAVITIME「上野駅 常磐線の時刻表（土休日を含む）」", url: "https://www.navitime.co.jp/diagram/timetable?node=00004067&lineId=00000151&updown=1&trainType=%E6%99%AE%E9%80%9A" },
  { label: "NAVITIME「成田駅 成田線の時刻表（土休日を含む）」", url: "https://www.navitime.co.jp/diagram/timetable?node=00004636&lineId=00000160&updown=0" },
  { label: "NAVITIME「大月駅 中央本線の時刻表（土休日を含む）」", url: "https://www.navitime.co.jp/diagram/timetable?node=00005579&lineId=00000176&updown=0" },
  { label: "東海道線の車窓", url: "https://note.com/suwacchi2/n/n96c5e2fee836" }
];

function renderGuidePage() {
  const container = $(".js-guide-section");
  container.textContent = "";
  const wrapper = appendText(container, "div", "rules-wrapper", "");
  appendText(wrapper, "h2", "rules-title", "普通列車グリーン車の乗り方ガイド");
  appendText(wrapper, "p", "rules-subtitle", "席の選び方から車内での過ごし方まで、はじめてでも迷わないために");
  GUIDE_SECTIONS.forEach(function (section) {
    wrapper.appendChild(createInfoSection(section));
  });
  wrapper.appendChild(createSources(GUIDE_SOURCES, "2026年12月24日に確認。参考にしたページ："));
}
