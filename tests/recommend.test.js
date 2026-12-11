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
