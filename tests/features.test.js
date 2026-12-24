// 目的別の特集（features.js）の中身が、テーマの条件に合っているかのテスト。
const test = require("node:test");
const assert = require("node:assert/strict");
const { FEATURES } = require("../docs/js/features.js");
const { PLANS } = require("../docs/js/data.js");

const plansOf = (id) =>
  FEATURES.find((f) => f.id === id).picks.map((pick) => PLANS.find((p) => p.id === pick.plan));

/** 「3,000〜4,000円程度（…）」の上限額 */
const maxBudget = (plan) =>
  Math.max(...plan.budget.split("（")[0].match(/[\d,]{4,}/g).map((n) => Number(n.replaceAll(",", ""))));

test("「現地予算3,000円まで」は、予算の上限が3,000円以内のプランをすべて含む", () => {
  const expected = PLANS.filter((p) => maxBudget(p) <= 3000).map((p) => p.id).sort();
  assert.deepEqual(plansOf("budget").map((p) => p.id).sort(), expected);
});

test("「温泉・日帰り湯」のプランは、説明か行き先に温泉・日帰り湯がある", () => {
  for (const p of plansOf("onsen")) {
    assert.match(p.description + p.spots.join(), /温泉|日帰り湯|極楽湯/, p.id);
  }
});
