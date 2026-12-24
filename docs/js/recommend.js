/**
 * プラン推薦ロジック（純粋関数）
 * app/（ブラウザ描画）と Node テストの両方で利用する。
 *
 * 優先順位:
 *   1. 現在利用可能な季節ブロック（期限切れ除外）
 *   2. 利用予定月（現在月）の一致
 *   3. 発駅の一致
 *   4. 全休／午後休の一致
 *   5. 片道所要時間（期限に応じて重み変更）
 *   6. 最終確認日の新しさ
 */

/**
 * 期限が切れていない季節ブロックを、期限の近い順に返す。
 * 有効期限は期限月の月末まで（README の季節ブロックの表）。
 * - date / day は月末の日（表示とカレンダー登録に使う）
 * - 期限切れかどうかは「翌月 1 日 0:00 より前か」で判定する（月末の当日中も使える）
 */
function getUpcomingDeadlinesFrom(SEASON_BLOCKS, now) {
  var year = now.getFullYear();
  var month = now.getMonth() + 1;
  return SEASON_BLOCKS.map(function (block) {
    var dlYear = year;
    if (block.deadlineMonth === 1 && month > 1) dlYear++;
    // new Date(年, 月, 0) は前の月の末日（月の日数に合わせる。7・10 月は 31 日）
    var date = new Date(dlYear, block.deadlineMonth, 0);
    var endExclusive = new Date(dlYear, block.deadlineMonth, 1);
    return {
      name: block.name,
      months: block.months,
      issueMonth: block.issueMonth,
      deadlineMonth: block.deadlineMonth,
      date: date,
      endExclusive: endExclusive,
      year: dlYear,
      day: date.getDate()
    };
  })
    .filter(function (d) { return now < d.endExclusive; })
    .sort(function (a, b) { return a.date - b.date; });
}

/** 期限日（月末）まで、あと何日か。期限日の当日は 0（-0 にしない）。 */
function daysUntil(date, now) {
  return Math.max(0, Math.ceil((date - now) / (1000 * 60 * 60 * 24)));
}

function recommendPlans(PLANS, SEASON_BLOCKS, context) {
  var now = context.now;
  var baseStation = context.baseStation; // "all" or 駅名
  var type = context.type;               // "all" or 全休/午後休
  var currentMonth = now.getMonth() + 1;

  var deadlines = getUpcomingDeadlinesFrom(SEASON_BLOCKS, now);
  // 現在月を含み、期限切れでないブロック（= 現在利用可能）
  var activeBlocks = deadlines.filter(function (d) { return d.months.indexOf(currentMonth) !== -1; });

  if (activeBlocks.length === 0) {
    return { items: [], meta: { message: "現在利用可能な季節ブロックがありません。", diffDays: null, hasExactMatch: false, isFallback: false, candidateCount: 0 } };
  }

  var nearestBlock = activeBlocks[0];
  var diffDays = daysUntil(nearestBlock.date, now);
  var activeNames = activeBlocks.map(function (b) { return b.name; });

  // 期限切れブロックを除外した候補
  var candidates = PLANS.filter(function (p) {
    // seasonBlock は文字列。対象月が2つのブロックにまたがるプランは配列
    return [].concat(p.seasonBlock).some(function (s) {
      return activeNames.indexOf(s.split("（")[0]) !== -1;
    });
  });

  var scored = candidates.map(function (p) {
    var score = 0;
    var reasons = [];

    if (p.targetMonth.indexOf(currentMonth) !== -1) {
      score += 30;
      reasons.push("今月（" + currentMonth + "月）利用できる季節ブロックです");
    }
    if (baseStation && baseStation !== "all" && p.baseStations.indexOf(baseStation) !== -1) {
      score += 20;
      reasons.push(baseStation + "発の条件に一致しています");
    }
    if (type && type !== "all" && p.type === type) {
      score += 15;
      reasons.push(type + "の条件に一致しています");
    }
    // 期限までの日数に応じた片道時間の重み付け
    if (diffDays < 3) {
      if (p.type === "午後休") score += 10;
      if (p.oneWayMinutes <= 60) {
        score += 15;
        reasons.push("片道" + p.oneWayMinutes + "分のため期限直前でも計画しやすいプランです");
      }
    } else if (diffDays < 8) {
      if (p.oneWayMinutes <= 90) {
        score += 10;
        reasons.push("片道90分以内のため期限近でも立ち寄りやすいプランです");
      }
    }
    if (p.lastVerified) {
      score += 5;
      reasons.push("最終確認日が新しいプランです");
    }
    if (reasons.length === 0) reasons.push(nearestBlock.name + "のグリーン券で利用可能なプランです");
    return { plan: p, score: score, reasons: reasons };
  });

  // 完全一致（月・発駅・休暇タイプのすべて一致）か
  function isExactMatch(plan) {
    var monthOk = plan.targetMonth.indexOf(currentMonth) !== -1;
    var stationOk = !baseStation || baseStation === "all" || plan.baseStations.indexOf(baseStation) !== -1;
    var typeOk = !type || type === "all" || plan.type === type;
    return monthOk && stationOk && typeOk;
  }

  // 完全一致を先に（期限が近いときの加点で、条件に合わないプランが上に来ないように）。
  // それぞれの中は点数の高い順、同点なら所要時間が短い順
  scored.sort(function (a, b) {
    var ea = isExactMatch(a.plan), eb = isExactMatch(b.plan);
    if (ea !== eb) return ea ? -1 : 1;
    if (b.score !== a.score) return b.score - a.score;
    return a.plan.oneWayMinutes - b.plan.oneWayMinutes;
  });

  var hasExactMatch = scored.some(function (s) { return isExactMatch(s.plan); });

  return {
    items: scored.slice(0, 3),
    meta: {
      activeBlock: nearestBlock.name,
      deadlineMonth: nearestBlock.deadlineMonth,
      diffDays: diffDays,
      hasExactMatch: hasExactMatch,
      isFallback: !hasExactMatch && scored.length > 0,
      candidateCount: candidates.length
    }
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { recommendPlans: recommendPlans, getUpcomingDeadlinesFrom: getUpcomingDeadlinesFrom, daysUntil: daysUntil };
}
