// 「グリーン車を降りたあと」の区分（access.js）のテスト。
const test = require("node:test");
const assert = require("node:assert/strict");
const { ACCESS_TYPES, accessType, transportCost } = require("../docs/js/access.js");
const { PLANS } = require("../docs/js/data.js");

const plan = (...additionalTransport) => ({ additionalTransport });

test("追加の移動がない、またはJRだけなら「JRのみ」", () => {
  assert.equal(accessType({}), "jr");
  assert.equal(accessType(plan({ kind: "jr" }, { kind: "other" })), "jr");
});

test("バス・船は「バス・船を使う」、私鉄があれば私鉄を優先する", () => {
  assert.equal(accessType(plan({ kind: "jr" }, { kind: "bus" })), "bus");
  assert.equal(accessType(plan({ kind: "boat" })), "bus");
  assert.equal(accessType(plan({ kind: "bus" }, { kind: "rail" })), "rail");
});

test("使わなくても回れる移動は区分に影響しない", () => {
  assert.equal(accessType(plan({ kind: "bus", optional: true })), "jr");
  assert.equal(accessType(plan({ kind: "rail", optional: true }, { kind: "bus" })), "bus");
});

test("所要時間と運賃の表記は、ある項目だけをつなぐ", () => {
  assert.equal(transportCost({ minutes: 40, fare: "片道810円" }), "約40分・片道810円");
  assert.equal(transportCost({ minutes: 35 }), "約35分");
  assert.equal(transportCost({}), "");
  assert.equal(transportCost({ kind: "bus", minutes: 20 }), "約20分・運賃は要確認");
  assert.equal(transportCost({ kind: "jr", minutes: 20 }), "約20分");
});

test("どの区分にもプランがある", () => {
  for (const { value } of ACCESS_TYPES) {
    assert.ok(PLANS.some((p) => accessType(p) === value), value);
  }
});
