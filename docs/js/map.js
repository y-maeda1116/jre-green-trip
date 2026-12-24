var ROUTE_LINES = [
  {
    name: "東海道線・伊東線",
    tagline: "熱海・伊東方面（静岡）",
    color: "#FF6D00",
    colorLight: "#FFF3E0",
    stations: [
      { name: "品川", fromTokyo: 10, fromShinjuku: 20 },
      { name: "横浜", fromTokyo: 25, fromShinjuku: 35 },
      { name: "大船", fromTokyo: 45, fromShinjuku: 55 },
      { name: "藤沢", fromTokyo: 55, fromShinjuku: 65 },
      { name: "小田原", fromTokyo: 80, fromShinjuku: 90 },
      { name: "熱海", fromTokyo: 110, fromShinjuku: null },
      { name: "伊東", fromTokyo: 135, fromShinjuku: null, isFarthest: true }
    ],
    // 東京発 主要駅の所要時間（目安・分）。null = 直達なし。green は stations.fromTokyo と一致。
    compare: [
      { station: "横浜", green: 25, express: null, shinkansen: 18 },
      { station: "小田原", green: 80, express: null, shinkansen: 33 },
      { station: "熱海", green: 110, express: 85, shinkansen: 45 },
      { station: "伊東", green: 135, express: 100, shinkansen: null }
    ]
  },
  {
    name: "常磐線",
    tagline: "高萩・水戸方面（茨城）",
    color: "#1565C0",
    colorLight: "#E3F2FD",
    stations: [
      { name: "日暮里", fromTokyo: 5, fromShinjuku: null },
      { name: "松戸", fromTokyo: 25, fromShinjuku: null },
      { name: "柏", fromTokyo: 35, fromShinjuku: null },
      { name: "取手", fromTokyo: 45, fromShinjuku: null },
      { name: "土浦", fromTokyo: 75, fromShinjuku: null },
      { name: "水戸", fromTokyo: 130, fromShinjuku: null },
      { name: "高萩", fromTokyo: 175, fromShinjuku: null, isFarthest: true }
    ],
    compare: [
      { station: "土浦", green: 75, express: 45, shinkansen: null },
      { station: "水戸", green: 130, express: 75, shinkansen: null },
      { station: "いわき", green: null, express: 130, shinkansen: null }
    ]
  },
  {
    name: "高崎線",
    tagline: "前橋方面（群馬）",
    color: "#E65100",
    colorLight: "#FBE9E7",
    stations: [
      { name: "上野", fromTokyo: 5, fromShinjuku: 20 },
      { name: "赤羽", fromTokyo: 12, fromShinjuku: 10 },
      { name: "大宮", fromTokyo: 30, fromShinjuku: 35 },
      { name: "熊谷", fromTokyo: 70, fromShinjuku: 70 },
      { name: "高崎", fromTokyo: 120, fromShinjuku: 115 },
      { name: "前橋", fromTokyo: 135, fromShinjuku: 130, isFarthest: true }
    ],
    compare: [
      { station: "大宮", green: 30, express: null, shinkansen: 20 },
      { station: "熊谷", green: 70, express: null, shinkansen: 35 },
      { station: "高崎", green: 120, express: null, shinkansen: 50 },
      { station: "前橋", green: 135, express: null, shinkansen: null }
    ]
  },
  {
    name: "宇都宮線",
    tagline: "宇都宮方面（栃木）",
    color: "#558B2F",
    colorLight: "#F1F8E9",
    stations: [
      { name: "上野", fromTokyo: 5, fromShinjuku: 20 },
      { name: "赤羽", fromTokyo: 12, fromShinjuku: 10 },
      { name: "大宮", fromTokyo: 30, fromShinjuku: 35 },
      { name: "小山", fromTokyo: 85, fromShinjuku: 80 },
      { name: "宇都宮", fromTokyo: 120, fromShinjuku: 115, isFarthest: true }
    ],
    compare: [
      { station: "小山", green: 85, express: null, shinkansen: 40 },
      { station: "宇都宮", green: 120, express: null, shinkansen: 75 },
      { station: "郡山", green: null, express: null, shinkansen: 90 }
    ]
  },
  {
    name: "総武快速線・房総",
    tagline: "成田空港・君津・成東方面（千葉）",
    color: "#1565C0",
    colorLight: "#E3F2FD",
    stations: [
      { name: "錦糸町", fromTokyo: 10, fromShinjuku: null },
      { name: "船橋", fromTokyo: 20, fromShinjuku: null },
      { name: "千葉", fromTokyo: 40, fromShinjuku: null },
      { name: "成田", fromTokyo: 75, fromShinjuku: null },
      { name: "成東", fromTokyo: 80, fromShinjuku: null, isFarthest: true },
      { name: "君津", fromTokyo: 80, fromShinjuku: null, isFarthest: true },
      { name: "上総一ノ宮", fromTokyo: 90, fromShinjuku: null, isFarthest: true },
      { name: "成田空港", fromTokyo: 90, fromShinjuku: null, isFarthest: true }
    ],
    compare: [
      { station: "千葉", green: 40, express: 30, shinkansen: null },
      { station: "成田", green: 75, express: 55, shinkansen: null },
      { station: "成田空港", green: 90, express: 60, shinkansen: null }
    ]
  },
  {
    name: "中央線快速・青梅線",
    tagline: "大月・青梅方面（山梨・東京）",
    color: "#F4511E",
    colorLight: "#FBE9E7",
    stations: [
      { name: "中野", fromTokyo: 15, fromShinjuku: 5 },
      { name: "三鷹", fromTokyo: 25, fromShinjuku: 15 },
      { name: "国分寺", fromTokyo: 35, fromShinjuku: 25 },
      { name: "立川", fromTokyo: 45, fromShinjuku: 35 },
      { name: "八王子", fromTokyo: 55, fromShinjuku: 45 },
      { name: "高尾", fromTokyo: 65, fromShinjuku: 55 },
      { name: "青梅", fromTokyo: 75, fromShinjuku: 65, isFarthest: true },
      { name: "大月", fromTokyo: 100, fromShinjuku: 95, isFarthest: true }
    ],
    compare: [
      { station: "八王子", green: 55, express: null, shinkansen: null },
      { station: "大月", green: 100, express: null, shinkansen: null }
    ]
  }
];

var renderMapPage;
var renderRulesPage;

(function () {
  "use strict";

  function $(sel) { return document.querySelector(sel); }

  var mapDeparture = "tokyo";

  var COMPARE_COLUMNS = [
    { key: "green", label: "グリーン車", highlight: true },
    { key: "express", label: "特急", highlight: false },
    { key: "shinkansen", label: "新幹線", highlight: false }
  ];

  function getMaxTime(route, departure) {
    var max = 0;
    route.stations.forEach(function (s) {
      var t = departure === "tokyo" ? s.fromTokyo : s.fromShinjuku;
      if (t !== null && t > max) max = t;
    });
    return max;
  }

  function isAccessible(route, departure) {
    return route.stations.some(function (s) {
      return departure === "tokyo" ? s.fromTokyo !== null : s.fromShinjuku !== null;
    });
  }

  function createDepartureToggle(departure) {
    var div = document.createElement("div");
    div.className = "map-departure-toggle";

    var options = [
      { value: "tokyo", label: "東京駅から出発" },
      { value: "shinjuku", label: "新宿駅から出発" }
    ];

    options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.className = "map-departure-toggle__btn" + (departure === opt.value ? " map-departure-toggle__btn--active" : "");
      btn.dataset.departure = opt.value;
      btn.textContent = opt.label;
      div.appendChild(btn);
    });

    return div;
  }

  function createSummary(sorted, departure) {
    var div = document.createElement("div");
    div.className = "map-summary";

    var farthest = sorted[0];
    var stationNames = [];
    farthest.route.stations.forEach(function (s) {
      var t = departure === "tokyo" ? s.fromTokyo : s.fromShinjuku;
      if (t === farthest.maxTime && s.isFarthest) stationNames.push(s.name);
    });

    div.textContent = "最遠：" + stationNames.join("・") + "（" + farthest.maxTime + "分）までグリーン車で直通可能";
    return div;
  }

  function createCompareCell(value, highlight) {
    var td = document.createElement("td");
    td.className = "route-compare__td" + (highlight ? " route-compare__td--green" : "");
    if (value === null) {
      td.textContent = "—";
      td.classList.add("route-compare__td--na");
    } else {
      td.textContent = "約" + value + "分";
    }
    return td;
  }

  function createCompareSection(route) {
    var section = document.createElement("div");
    section.className = "route-compare";

    var title = document.createElement("div");
    title.className = "route-compare__title";
    title.textContent = "列車種別比較（東京発）";
    section.appendChild(title);

    var scroll = document.createElement("div");
    scroll.className = "route-compare__scroll";

    var table = document.createElement("table");
    table.className = "route-compare__table";

    var thead = document.createElement("thead");
    var headRow = document.createElement("tr");

    var headStation = document.createElement("th");
    headStation.className = "route-compare__th route-compare__th--station";
    headStation.textContent = "行き先";
    headRow.appendChild(headStation);

    COMPARE_COLUMNS.forEach(function (col) {
      var th = document.createElement("th");
      th.className = "route-compare__th";
      th.textContent = col.label;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    route.compare.forEach(function (row) {
      var tr = document.createElement("tr");

      var stationTh = document.createElement("th");
      stationTh.className = "route-compare__th route-compare__th--station";
      stationTh.scope = "row";
      stationTh.textContent = row.station;
      tr.appendChild(stationTh);

      COMPARE_COLUMNS.forEach(function (col) {
        tr.appendChild(createCompareCell(row[col.key], col.highlight));
      });

      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    scroll.appendChild(table);
    section.appendChild(scroll);
    return section;
  }

  function createRouteCard(route, departure) {
    var card = document.createElement("div");
    card.className = "route-card";
    card.style.setProperty("--route-color", route.color);
    card.style.setProperty("--route-color-light", route.colorLight);

    var header = document.createElement("div");
    header.className = "route-card__header";

    var colorBox = document.createElement("div");
    colorBox.className = "route-card__color";
    colorBox.style.backgroundColor = route.color;
    header.appendChild(colorBox);

    var nameEl = document.createElement("div");
    nameEl.className = "route-card__name";
    nameEl.textContent = route.name;
    header.appendChild(nameEl);

    var tagEl = document.createElement("span");
    tagEl.className = "route-card__tagline";
    tagEl.textContent = route.tagline;
    header.appendChild(tagEl);

    card.appendChild(header);

    var timeline = document.createElement("div");
    timeline.className = "route-timeline";

    route.stations.forEach(function (station) {
      var time = departure === "tokyo" ? station.fromTokyo : station.fromShinjuku;
      if (time === null) return;

      var row = document.createElement("div");
      row.className = "route-station" + (station.isFarthest ? " route-station--farthest" : "");
      row.style.setProperty("--route-color", route.color);

      var nameSpan = document.createElement("span");
      nameSpan.className = "route-station__name";
      nameSpan.textContent = station.name;
      row.appendChild(nameSpan);

      var timeSpan = document.createElement("span");
      timeSpan.className = "route-station__time";
      timeSpan.textContent = "約" + time + "分";
      row.appendChild(timeSpan);

      timeline.appendChild(row);
    });

    card.appendChild(timeline);

    if (route.compare && route.compare.length) {
      card.appendChild(createCompareSection(route));
    }

    return card;
  }

  renderMapPage = function (departure) {
    if (departure) mapDeparture = departure;
    var container = $(".js-map-section");
    while (container.firstChild) container.removeChild(container.firstChild);

    var wrapper = document.createElement("div");
    wrapper.className = "map-wrapper";

    var toggle = createDepartureToggle(mapDeparture);
    wrapper.appendChild(toggle);

    var compareNote = document.createElement("div");
    compareNote.className = "map-note";
    compareNote.textContent = "各路線カードの下部に、列車種別（グリーン車／特急／新幹線）の所要時間比較を掲載。東京発基準の目安で、特急・新幹線はグリーン券の対象外（参考値）です。東海道線の函南・三島・沼津はJR東海の区間で、JRE BANK特典のグリーン券では利用できません。";
    wrapper.appendChild(compareNote);

    var sorted = ROUTE_LINES
      .filter(function (route) { return isAccessible(route, mapDeparture); })
      .map(function (route) { return { route: route, maxTime: getMaxTime(route, mapDeparture) }; })
      .sort(function (a, b) { return b.maxTime - a.maxTime; });

    if (sorted.length > 0) {
      wrapper.appendChild(createSummary(sorted, mapDeparture));
    }

    sorted.forEach(function (item) {
      wrapper.appendChild(createRouteCard(item.route, mapDeparture));
    });

    if (mapDeparture === "shinjuku") {
      var note = document.createElement("div");
      note.className = "map-note";
      note.textContent = "※ 常磐線・総武快速線は新宿からの直通がありません（乗り換えが必要）。";
      wrapper.appendChild(note);
    }

    container.appendChild(wrapper);

    toggle.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-departure]");
      if (!btn) return;
      mapDeparture = btn.dataset.departure;
      renderMapPage(mapDeparture);
    });
  };

  function createRuleCard(rule) {
    var card = document.createElement("div");
    card.className = "rule-card rule-card--" + rule.type;

    var icon = document.createElement("div");
    icon.className = "rule-card__icon";
    icon.textContent = rule.type === "pro" ? "💡" : "⚠️";
    card.appendChild(icon);

    var title = document.createElement("h3");
    title.className = "rule-card__title";
    title.textContent = rule.title;
    card.appendChild(title);

    var desc = document.createElement("p");
    desc.className = "rule-card__description";
    desc.textContent = rule.description;
    card.appendChild(desc);

    var example = document.createElement("div");
    example.className = "rule-card__example";
    example.textContent = rule.example;
    card.appendChild(example);

    return card;
  }

  // 利用ルールの表・手順。内容は RULE_SOURCES のページで確認したもの
  var INFO_SECTIONS = [
    {
      title: "いつもらえて、いつまで使える？",
      lead: "判定日に資産残高50万円以上などの条件を満たすと1枚、年に最大4枚進呈されます。有効期間は進呈日から約3か月。実際の期限は、アプリの表示で確認してください。",
      head: ["判定日", "進呈の目安", "使える期間の目安"],
      rows: [
        ["12月25日", "2月1日以降", "2月〜4月末"],
        ["3月25日", "5月1日以降", "5月〜7月末"],
        ["6月25日", "8月1日以降", "8月〜10月末"],
        ["9月25日", "11月1日以降", "11月〜翌1月末"]
      ]
    },
    {
      title: "受け取りから乗車までの流れ",
      steps: [
        "乗車する当日に、モバイルSuicaアプリの「Suicaグリーン券メニュー」を開く",
        "JRE BANK特典のグリーン券を選び、乗車駅と降車駅を指定して受け取る",
        "いつもどおり改札を通り、グリーン車の空いている席（ランプが赤）に座る",
        "座席の上の読み取り部にスマートフォンをタッチし、ランプが緑になれば完了",
        "席を移るときや乗り継ぐときは、もう一度タッチする"
      ]
    },
    {
      title: "どこまで乗るとお得？",
      lead: "ふつうに買うSuicaグリーン券は、乗る距離で料金が決まります。1枚で比べると、101km以上の区間に使うのが一番お得です。",
      head: ["営業キロ", "Suicaグリーン料金", "東京駅からの例"],
      rows: [
        ["50kmまで", "750円", "八王子（47.4km）"],
        ["100kmまで", "1,000円", "土浦・小山・小田原・上総一ノ宮・大月"],
        ["101km以上", "1,550円", "熱海・伊東・高崎・宇都宮・水戸"]
      ],
      note: "同じ行き先でも発駅で変わります。熱海までは東京から104.6kmで1,550円の区間、品川からだと97.8kmで1,000円の区間です。"
    }
  ];

  var RULE_SOURCES = [
    { label: "JRE BANK「JR東日本特典」", url: "https://www.rakuten-bank.co.jp/jrebank/campaign/jreg-tokuten/" },
    { label: "JR東日本「普通列車グリーン車」", url: "https://www.jreast.co.jp/railway/train/green/index.html" },
    { label: "JR東日本「グリーン料金・乗り継ぎ」", url: "https://www.jreast.co.jp/kippu/15.html" }
  ];

  function appendText(parent, tag, className, text) {
    var el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function createInfoTable(section) {
    var scroll = document.createElement("div");
    scroll.className = "rules-info__scroll";
    var table = document.createElement("table");
    table.className = "rules-info__table";

    var headRow = document.createElement("tr");
    section.head.forEach(function (text) {
      appendText(headRow, "th", "rules-info__th", text).scope = "col";
    });
    var thead = document.createElement("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    section.rows.forEach(function (row) {
      var tr = document.createElement("tr");
      row.forEach(function (text) { appendText(tr, "td", "rules-info__td", text); });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    scroll.appendChild(table);
    return scroll;
  }

  function createInfoSection(section) {
    var el = document.createElement("section");
    el.className = "rules-info";
    appendText(el, "h3", "rules-info__title", section.title);
    if (section.lead) appendText(el, "p", "rules-info__text", section.lead);
    if (section.rows) el.appendChild(createInfoTable(section));
    if (section.steps) {
      var ol = document.createElement("ol");
      ol.className = "rules-info__steps";
      section.steps.forEach(function (step) { appendText(ol, "li", "rules-info__step", step); });
      el.appendChild(ol);
    }
    if (section.note) appendText(el, "p", "rules-info__text", section.note);
    return el;
  }

  function createSources() {
    var el = document.createElement("p");
    el.className = "rules-sources";
    el.appendChild(document.createTextNode("2026年12月24日に確認。最新の内容は公式ページへ："));
    RULE_SOURCES.forEach(function (source, i) {
      if (i > 0) el.appendChild(document.createTextNode("、"));
      var a = appendText(el, "a", "rules-sources__link", source.label);
      a.href = source.url;
      a.target = "_blank";
      a.rel = "noopener";
    });
    return el;
  }

  renderRulesPage = function () {
    var container = $(".js-rules-section");
    while (container.firstChild) container.removeChild(container.firstChild);

    var wrapper = document.createElement("div");
    wrapper.className = "rules-wrapper";

    var title = document.createElement("h2");
    title.className = "rules-title";
    title.textContent = "JRE BANK特典グリーン券の重要ルール";
    wrapper.appendChild(title);

    var subtitle = document.createElement("p");
    subtitle.className = "rules-subtitle";
    subtitle.textContent = "知っておけば損しない、グリーン券利用のポイント";
    wrapper.appendChild(subtitle);

    var rules = [
      {
        type: "pro",
        title: "改札を出ない乗り継ぎが可能",
        description: "改札を出なければ、同一方向の列車に1枚のグリーン券で乗り継げます。降りる前と乗り継いだ後に、座席上の読み取り部へのタッチが必要です。大船駅では、藤沢方面と北鎌倉方面の乗り継ぎも1枚でできます。",
        example: "例：大宮 → 大船（東海道線直通）→ 横須賀線に乗り換えて逗子へ（1枚でOK）"
      },
      {
        type: "warning",
        title: "方向が変わる乗り継ぎは2枚必要",
        description: "東京駅・新宿駅で中央線快速と他線区を乗り継ぐ場合は、区間ごとにグリーン券が必要です。立川駅での八王子方面と青梅線、大宮駅での宇都宮線と高崎線、品川駅での横須賀線（西大井方面）と東海道線（大井町方面）なども、同じく1枚では乗り継げません。",
        example: "例：立川 → 東京（中央線快速）→ 横浜（東海道線）は2枚必要"
      },
      {
        type: "warning",
        title: "沼津・三島・函南までは使えない",
        description: "特典のグリーン券が使えるのは、JR東日本の営業路線内だけです。JR東海の区間になる函南・三島・沼津の各駅を含む利用はできません。東海道線で使えるのは熱海まで、伊東線は伊東までです。",
        example: "例：沼津へ行くときは、熱海までグリーン車、熱海から普通車"
      },
      {
        type: "warning",
        title: "受け取った券は当日限り",
        description: "モバイルSuicaアプリで受け取り操作をしたグリーン券は、その日しか使えません。前日までに受け取らず、乗車する当日に、行き先が決まってから受け取りましょう。",
        example: "例：旅行の前夜に受け取ると、翌日の旅行では使えない"
      }
    ];

    rules.forEach(function (rule) {
      wrapper.appendChild(createRuleCard(rule));
    });

    INFO_SECTIONS.forEach(function (section) {
      wrapper.appendChild(createInfoSection(section));
    });

    var tipsTitle = document.createElement("h3");
    tipsTitle.className = "rules-tips-title";
    tipsTitle.textContent = "その他の注意点";
    wrapper.appendChild(tipsTitle);

    var tipsList = document.createElement("ul");
    tipsList.className = "rules-tips-list";

    var tips = [
      "普通列車（快速・普通）の2階建てグリーン車のみ対象。特急には使用不可。",
      "受け取れるのはモバイルSuicaだけ。カードタイプのSuicaでは使えません。",
      "モバイルSuicaを複数登録している人は、どの端末に届くかを進呈前に確認しておくと安心です。",
      "座席は自由席です。通路やデッキに立つ場合もグリーン券が必要です。",
      "満席で普通車に移るときは、グリーンアテンダントに申し出て「不使用証」を受け取り、7日以内に専用フォームで申告します。",
      "一部、グリーン車を連結していない車両で運転する列車があります。乗る前に時刻表で確認しましょう。"
    ];

    tips.forEach(function (tip) {
      var li = document.createElement("li");
      li.textContent = tip;
      tipsList.appendChild(li);
    });

    wrapper.appendChild(tipsList);
    wrapper.appendChild(createSources());
    container.appendChild(wrapper);
  };
})();
