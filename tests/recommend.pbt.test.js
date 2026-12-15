// プロパティベーステスト（fast-check）。node --test tests/*.test.js で実行する。
// 性質は、非公開の検証（Lean）で証明したものと同じ。境界の値（月末の最後、翌月 1 日 0:00）は生成器に混ぜる。
const test = require("node:test");
const fc = require("fast-check");
const { getUpcomingDeadlinesFrom, recommendPlans } = require("../docs/js/recommend.js");
const { SEASON_BLOCKS } = require("../docs/js/data.js");

const lastDay = (y, m) => new Date(y, m, 0).getDate(); // m は 1〜12

// 任意の日時（2020〜2040 年、分単位）
const anyMoment = fc
  .record({
    y: fc.integer({ min: 2020, max: 2040 }),
    m: fc.integer({ min: 1, max: 12 }),
    d: fc.integer({ min: 1, max: 31 }),
    minute: fc.integer({ min: 0, max: 1439 }),
  })
  .map(({ y, m, d, minute }) => new Date(y, m - 1, Math.min(d, lastDay(y, m)), 0, minute));

// 境界: 期限月の月末の 23:59 と、翌月 1 日の 0:00
const boundaryMoment = fc
  .record({ y: fc.integer({ min: 2020, max: 2040 }), dm: fc.constantFrom(1, 4, 7, 10), after: fc.boolean() })
  .map(({ y, dm, after }) => (after ? new Date(y, dm, 1, 0, 0) : new Date(y, dm - 1, lastDay(y, dm), 23, 59)));

// 期限の 3 日前以内（推薦で、期限が近いときの加点が入る範囲）
const nearDeadline = fc
  .record({
    y: fc.integer({ min: 2020, max: 2040 }),
    dm: fc.constantFrom(1, 4, 7, 10),
    back: fc.integer({ min: 0, max: 2 }),
    minute: fc.integer({ min: 0, max: 1439 }),
  })
  .map(({ y, dm, back, minute }) => new Date(y, dm - 1, lastDay(y, dm) - back, 0, minute));

const moment = fc.oneof(anyMoment, boundaryMoment, nearDeadline);

/** モデル: 1 月が期限のブロックは、いつでも次の 1 月末まで使える。ほかは期限月以前なら使える */
const activeInModel = (deadlineMonth, now) => deadlineMonth === 1 || now.getMonth() + 1 <= deadlineMonth;

test("期限: 期限月の月末の最後まで使え、翌月 1 日 0:00 で使えなくなる", () => {
  fc.assert(
    fc.property(moment, (now) => {
      const names = getUpcomingDeadlinesFrom(SEASON_BLOCKS, now).map((d) => d.name);
      for (const b of SEASON_BLOCKS) {
        if (names.includes(b.name) !== activeInModel(b.deadlineMonth, now)) return false;
      }
      return true;
    }),
  );
});

test("期限: 期限日は期限月の月末で、期限の近い順に並ぶ", () => {
  fc.assert(
    fc.property(moment, (now) => {
      const list = getUpcomingDeadlinesFrom(SEASON_BLOCKS, now);
      const monthEnd = list.every(
        (d) => d.date.getMonth() + 1 === d.deadlineMonth && d.day === lastDay(d.year, d.deadlineMonth),
      );
      const sorted = list.every((d, i) => i === 0 || list[i - 1].date <= d.date);
      const notPast = list.every((d) => now < d.endExclusive);
      return monthEnd && sorted && notPast;
    }),
  );
});

// 推薦: 条件と、ばらばらなプランを作る
const STATIONS = ["東京", "品川", "新宿", "上野", "横浜"];
const TYPES = ["全休", "午後休"];
const plan = fc.record({
  id: fc.uuid(),
  baseStations: fc.subarray(STATIONS, { minLength: 1 }),
  type: fc.constantFrom(...TYPES),
  targetMonth: fc.subarray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], { minLength: 1 }),
  seasonBlock: fc.constantFrom(...SEASON_BLOCKS.map((b) => b.name + "（" + b.issueMonth + "）")),
  oneWayMinutes: fc.integer({ min: 20, max: 200 }),
  lastVerified: fc.option(fc.constant("2026-12-15"), { nil: undefined }),
});
// 並べ替えの不具合は期限直前にしか出ないので、推薦では期限直前を多めに出す
const context = fc.record({
  now: fc.oneof({ arbitrary: moment, weight: 1 }, { arbitrary: nearDeadline, weight: 3 }),
  baseStation: fc.constantFrom("all", ...STATIONS),
  type: fc.constantFrom("all", ...TYPES),
});

const isExact = (p, ctx) =>
  p.targetMonth.includes(ctx.now.getMonth() + 1) &&
  (ctx.baseStation === "all" || p.baseStations.includes(ctx.baseStation)) &&
  (ctx.type === "all" || p.type === ctx.type);

test("推薦: 条件にすべて合うプランは、合わないプランより上に来る", () => {
  fc.assert(
    fc.property(fc.array(plan, { maxLength: 30 }), context, (plans, ctx) => {
      const r = recommendPlans(plans, SEASON_BLOCKS, ctx);
      const flags = r.items.map((s) => isExact(s.plan, ctx));
      // true のあとに false はよいが、false のあとに true は来ない
      const ordered = flags.every((f, i) => i === 0 || flags[i - 1] || !f);
      // 完全一致があれば、先頭は完全一致
      const firstIsExact = !r.meta.hasExactMatch || flags[0] === true;
      return ordered && firstIsExact;
    }),
    { numRuns: 500 },
  );
});

test("推薦: 出すのは今使えるブロックのプランだけで、3 件まで", () => {
  fc.assert(
    fc.property(fc.array(plan, { maxLength: 30 }), context, (plans, ctx) => {
      const active = getUpcomingDeadlinesFrom(SEASON_BLOCKS, ctx.now)
        .filter((d) => d.months.includes(ctx.now.getMonth() + 1))
        .map((d) => d.name);
      const r = recommendPlans(plans, SEASON_BLOCKS, ctx);
      return r.items.length <= 3 && r.items.every((s) => active.includes(s.plan.seasonBlock.split("（")[0]));
    }),
  );
});
