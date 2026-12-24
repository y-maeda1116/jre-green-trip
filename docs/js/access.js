"use strict";

// 追加の移動（additionalTransport）の種類。kind に書く値と表示名
const TRANSPORT_KINDS = {
  jr: "JR（普通車）",
  rail: "私鉄など",
  bus: "バス",
  boat: "船",
  other: "その他"
};

// 「乗り換え」の絞り込みの選択肢
const ACCESS_TYPES = [
  { value: "jr", label: "JRのみ" },
  { value: "rail", label: "私鉄に乗り換え" },
  { value: "bus", label: "バス・船を使う" }
];

/**
 * グリーン車を降りたあとの行き方で、プランを1つの区分に分ける。
 * 任意の移動（optional）と、ケーブルカー・タクシーなど（other）は区分に影響しない。
 * 私鉄とバスの両方を使うプランは「私鉄に乗り換え」。
 */
function accessType(plan) {
  const kinds = (plan.additionalTransport || [])
    .filter(function(t) { return !t.optional; })
    .map(function(t) { return t.kind; });
  if (kinds.includes("rail")) return "rail";
  if (kinds.includes("bus") || kinds.includes("boat")) return "bus";
  return "jr";
}

/** 追加の移動1件の、所要時間と運賃の表記。例: 約40分・片道810円 */
function transportCost(t) {
  const parts = [];
  if (t.minutes) parts.push("約" + t.minutes + "分");
  if (t.fare) parts.push(t.fare);
  else if (["rail", "bus", "boat"].includes(t.kind)) parts.push("運賃は要確認");
  return parts.join("・");
}

// Node.js（検証スクリプト・テスト）から読み込めるようにする。ブラウザ側には影響しない。
if (typeof module !== "undefined" && module.exports) {
  module.exports = { TRANSPORT_KINDS, ACCESS_TYPES, accessType, transportCost };
}
