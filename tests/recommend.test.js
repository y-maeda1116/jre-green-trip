// 季節ブロックの期限（recommend.js）のテスト。node --test tests/*.test.js で実行する。
const test = require("node:test");
const assert = require("node:assert/strict");
const { getUpcomingDeadlinesFrom, recommendPlans, daysUntil } = require("../docs/js/recommend.js");
const { PLANS, SEASON_BLOCKS } = require("../docs/js/data.js");

const names = (now) => getUpcomingDeadlinesFrom(SEASON_BLOCKS, now).map((d) => d.name);

test("期限月の月末の当日中は、そのブロックを使える", () => {
  assert.ok(names(new Date(2026, 3, 30, 10, 0)).includes("1-4月期"));
  assert.ok(names(new Date(2026, 6, 31, 23, 59)).includes("4-7月期"));
  assert.ok(names(new Date(2026, 9, 31, 9, 0)).includes("7-10月期"));
  assert.ok(names(new Date(2027, 0, 31, 20, 0)).includes("11-1月期"));
});

test("翌月 1 日 0:00 で期限切れになる", () => {
  assert.ok(!names(new Date(2026, 7, 1, 0, 0)).includes("4-7月期"));
  assert.ok(!names(new Date(2026, 4, 1, 0, 0)).includes("1-4月期"));
});

test("期限日は月末（7・10 月は 31 日）", () => {
  const byName = Object.fromEntries(
    getUpcomingDeadlinesFrom(SEASON_BLOCKS, new Date(2026, 0, 15)).map((d) => [d.name, d.day]),
  );
  assert.deepEqual(byName, { "11-1月期": 31, "1-4月期": 30, "4-7月期": 31, "7-10月期": 31 });
});

test("最終日は、期限の近いブロックを推薦し、残り 0 日とする", () => {
  const r = recommendPlans(PLANS, SEASON_BLOCKS, { now: new Date(2026, 6, 31, 12, 0), baseStation: "all", type: "all" });
  assert.equal(r.meta.activeBlock, "4-7月期");
  assert.ok(Object.is(r.meta.diffDays, 0));
  assert.equal(daysUntil(new Date(2026, 6, 31), new Date(2026, 6, 29, 12, 0)), 2);
});

test("条件にすべて合うプランは、合わないプランより上に来る（期限が近い加点があっても）", () => {
  const stations = ["all", ...new Set(PLANS.flatMap((p) => p.baseStations))];
  const types = ["all", ...new Set(PLANS.map((p) => p.type))];
  let checked = 0;
  for (let m = 0; m < 12; m++) {
    for (let d = 1; d <= 31; d++) {
      const now = new Date(2026, m, d, 12);
      if (now.getMonth() !== m) continue;
      for (const baseStation of stations) {
        for (const type of types) {
          const r = recommendPlans(PLANS, SEASON_BLOCKS, { now, baseStation, type });
          const exact = r.items.map((s) =>
            s.plan.targetMonth.includes(m + 1) &&
            (baseStation === "all" || s.plan.baseStations.includes(baseStation)) &&
            (type === "all" || s.plan.type === type));
          const firstNon = exact.indexOf(false);
          if (firstNon !== -1) assert.equal(exact.indexOf(true, firstNon), -1, `${now.toDateString()} ${baseStation} ${type}`);
          checked++;
        }
      }
    }
  }
  assert.ok(checked > 0);
});

test("2026-01-24・全休: 期限直前の午後休プランは、全休のプランより下になる", () => {
  const r = recommendPlans(PLANS, SEASON_BLOCKS, { now: new Date(2026, 0, 24, 12), baseStation: "all", type: "全休" });
  assert.deepEqual(r.items.map((s) => s.plan.type), ["全休", "全休", "午後休"]);
});
