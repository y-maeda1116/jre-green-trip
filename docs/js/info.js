"use strict";

// 利用ルールと乗り方ガイドで共用する、見出し・表・手順・出典の描画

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

function createSources(sources, intro) {
  var el = document.createElement("p");
  el.className = "rules-sources";
  el.appendChild(document.createTextNode(intro));
  sources.forEach(function (source, i) {
    if (i > 0) el.appendChild(document.createTextNode("、"));
    var a = appendText(el, "a", "rules-sources__link", source.label);
    a.href = source.url;
    a.target = "_blank";
    a.rel = "noopener";
  });
  return el;
}
