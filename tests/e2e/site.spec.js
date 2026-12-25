// @ts-check
const { test, expect } = require('@playwright/test');
const { PLANS } = require('../../docs/js/data.js');
const { FEATURES } = require('../../docs/js/features.js');
const { accessType } = require('../../docs/js/access.js');

const at = (iso) => new Date(`${iso}+09:00`);

async function open(page, iso = '2026-12-16T10:00:00') {
  await page.clock.setFixedTime(at(iso));
  await page.goto('/');
}

/** アプリとは別に数えた、条件に合うプランの数 */
function count({ station = 'all', month = 'all', type = 'all' } = {}) {
  return PLANS.filter(
    (p) =>
      (station === 'all' || p.baseStations.includes(station)) &&
      (month === 'all' || p.targetMonth.includes(Number(month))) &&
      (type === 'all' || p.type === type),
  ).length;
}

const cards = (page) => page.locator('.js-cards > .card');
const resultCount = (page) => page.locator('.js-result-count');

test('4 つのページを行き来できる', async ({ page }) => {
  await open(page);
  await expect(page.locator('.js-page-plans')).toBeVisible();
  await page.locator('.nav-tabs__btn', { hasText: '運行マップ・時間' }).click();
  await expect(page.locator('.js-page-map')).toBeVisible();
  await expect(page.locator('.js-page-plans')).toBeHidden();
  await expect(page.locator('.route-card').first()).toBeVisible();
  await page.locator('.nav-tabs__btn', { hasText: '乗り方ガイド' }).click();
  await expect(page.locator('.js-page-guide')).toBeVisible();
  await expect(page.locator('.js-page-guide .rules-info').first()).toContainText('どの席に座る？');
  await page.locator('.nav-tabs__btn', { hasText: '利用ルール' }).click();
  await expect(page.locator('.js-page-rules')).toBeVisible();
  await expect(page.locator('.rule-card').first()).toBeVisible();
  await page.locator('.nav-tabs__btn', { hasText: '行き先を探す' }).click();
  await expect(page.locator('.js-page-plans')).toBeVisible();
  await expect(page.locator('.nav-tabs__btn--active')).toHaveText('行き先を探す');
});

test('最初は全プランが出て、発駅・月・休暇タイプで絞り込める', async ({ page }) => {
  await open(page);
  await expect(resultCount(page)).toHaveText(`${PLANS.length}件のプランが見つかりました`);
  await expect(cards(page)).toHaveCount(PLANS.length);

  await page.locator('.js-station-toggle [data-station="新宿"]').click();
  await expect(cards(page)).toHaveCount(count({ station: '新宿' }));
  await page.locator('.js-month-filter [data-month="3"]').click();
  await expect(cards(page)).toHaveCount(count({ station: '新宿', month: '3' }));
  await page.locator('.js-type-filter [data-type="午後休"]').click();
  const n = count({ station: '新宿', month: '3', type: '午後休' });
  await expect(cards(page)).toHaveCount(n);
  await expect(resultCount(page)).toHaveText(`${n}件のプランが見つかりました`);

  // 条件を「すべて」に戻すと全件に戻る
  await page.locator('.js-station-toggle [data-station="all"]').click();
  await page.locator('.js-month-filter [data-month="all"]').click();
  await page.locator('.js-type-filter [data-type="all"]').click();
  await expect(cards(page)).toHaveCount(PLANS.length);
});

test('クイックフィルタは今月・来月で絞り込み、もう一度押すと外れる', async ({ page }) => {
  await open(page, '2026-12-16T10:00:00');
  const now = page.locator('.quick-filter-btn[data-quick="now"]');
  const weekend = page.locator('.quick-filter-btn[data-quick="weekend"]');
  await expect(now).toHaveText('12月の午後休プラン');

  // 先にほかの条件を入れておいても、クイックフィルタを押すと外れる
  await page.locator('.js-station-toggle [data-station="横浜"]').click();
  await now.click();
  await expect(cards(page)).toHaveCount(
    PLANS.filter((p) => p.type === '午後休' && p.targetMonth.includes(12)).length,
  );
  await expect(page.locator('.station-toggle__btn--active')).toHaveText('全駅');

  // 12 月の「来月」は翌年の 1 月
  await weekend.click();
  await expect(weekend).toHaveClass(/quick-filter-btn--active/);
  await expect(now).not.toHaveClass(/quick-filter-btn--active/);
  await expect(cards(page)).toHaveCount(
    PLANS.filter((p) => p.type === '全休' && (p.targetMonth.includes(12) || p.targetMonth.includes(1))).length,
  );

  await weekend.click();
  await expect(cards(page)).toHaveCount(PLANS.length);
});

test('特集は発駅と重ねて絞り込め、もう一度押すと外れる', async ({ page }) => {
  await open(page);
  const rain = FEATURES.find((f) => f.id === 'rain');
  const btn = page.locator('.js-feature-filter [data-feature="rain"]');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.js-feature-lead')).toHaveText(rain.lead);
  await expect(cards(page)).toHaveCount(rain.picks.length);
  await expect(page.locator('.card__point')).toHaveText(rain.picks.map((p) => p.point));

  await page.locator('.js-station-toggle [data-station="上野"]').click();
  await expect(cards(page)).toHaveCount(
    rain.picks.filter((x) => PLANS.find((p) => p.id === x.plan)?.baseStations.includes('上野')).length,
  );
  await page.locator('.js-station-toggle [data-station="all"]').click();

  await btn.click();
  await expect(page.locator('.js-feature-lead')).toBeHidden();
  await expect(cards(page)).toHaveCount(PLANS.length);

  // クイックフィルタを押すと特集は外れる
  await btn.click();
  await page.locator('.quick-filter-btn[data-quick="now"]').click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect(cards(page)).toHaveCount(
    PLANS.filter((p) => p.type === '午後休' && p.targetMonth.includes(12)).length,
  );
});

for (const c of [
  { now: '2026-12-16T10:00:00', text: '1月末が期限！（あと46日）— 11-1月期のグリーン券を使い切ろう！' },
  { now: '2026-06-15T10:00:00', text: '7月末が期限！（あと46日）— 5-7月期のグリーン券を使い切ろう！' },
  // 期限の月の末日は「あと0日」。7 月は 31 日まである
  { now: '2026-07-31T23:00:00', text: '7月末が期限！（あと0日）— 5-7月期のグリーン券を使い切ろう！' },
  // 4 月末の期限が過ぎた翌日。次の期限（7 月末）は 60 日より先なので出さない
  { now: '2026-05-01T10:00:00', hidden: true },
  // 60 日より先の期限は出さない
  { now: '2026-08-01T10:00:00', hidden: true },
  { now: '2026-09-01T10:00:00', text: '10月末が期限！（あと60日）— 8-10月期のグリーン券を使い切ろう！' },
]) {
  test(`期限アラート: ${c.now} は「${c.hidden ? '出さない（60 日より先）' : c.text}」`, async ({ page }) => {
    await open(page, c.now);
    const banner = page.locator('.js-alert-banner');
    if (c.hidden) {
      await expect(banner).toHaveClass(/alert-banner--hidden/);
    } else {
      await expect(banner).not.toHaveClass(/alert-banner--hidden/);
      await expect(page.locator('.js-alert-text')).toHaveText(c.text);
    }
  });
}

test('カレンダー登録のリンクは期限の日（終日）になっていて、閉じられる', async ({ page }) => {
  await open(page, '2026-12-16T10:00:00');
  await page.locator('.js-calendar-btn').click();
  const overlay = page.locator('.js-calendar-modal-overlay');
  await expect(overlay).not.toHaveClass(/calendar-modal-overlay--hidden/);
  const items = page.locator('.calendar-modal__item');
  await expect(items).toHaveCount(1);
  await expect(items.first()).toContainText('1月末（11-1月期）');
  const href = await items.first().locator('a').getAttribute('href');
  const url = new URL(/** @type {string} */ (href));
  expect(url.hostname).toBe('calendar.google.com');
  expect(url.searchParams.get('dates')).toBe('20270131/20270201');
  await expect(items.first().locator('a')).toHaveAttribute('rel', 'noopener');

  await page.locator('.js-calendar-close').click();
  await expect(overlay).toHaveClass(/calendar-modal-overlay--hidden/);
});

test('運行マップは東京発と新宿発を切り替えられる', async ({ page }) => {
  await open(page);
  await page.locator('.nav-tabs__btn', { hasText: '運行マップ・時間' }).click();
  const tokyo = page.locator('.map-departure-toggle__btn').filter({ hasText: '東京' });
  const shinjuku = page.locator('.map-departure-toggle__btn').filter({ hasText: '新宿' });
  await expect(tokyo).toHaveClass(/--active/);
  const tokyoSummary = await page.locator('.map-summary').textContent();
  await shinjuku.click();
  await expect(page.locator('.map-departure-toggle__btn--active')).toContainText('新宿');
  await expect(page.getByText('※ 常磐線・総武快速線は新宿からの直通がありません（乗り換えが必要）。')).toBeVisible();
  await expect(page.locator('.map-summary')).not.toHaveText(/** @type {string} */ (tokyoSummary));
});

test('どのカードにもグリーン車に乗る区間が出て、注意があるときは続けて出る', async ({ page }) => {
  await open(page);
  await expect(page.locator('.js-cards .card__green-section')).toHaveText(
    PLANS.map((p) => `${p.baseStations.join('・')} → ${p.greenCarSection.to}（${p.greenCarSection.line}）`),
  );
  await expect(page.locator('.js-cards .card__green-note')).toHaveText(
    PLANS.filter((p) => p.greenCarNote).map((p) => p.greenCarNote),
  );
});

test('グリーン車を降りたあとの行き方で、発駅・特集と重ねて絞り込める', async ({ page }) => {
  await open(page);
  const plansOf = (type, list = PLANS) => list.filter((p) => accessType(p) === type);
  for (const type of ['jr', 'rail', 'bus']) {
    await page.locator(`.js-access-filter [data-access="${type}"]`).click();
    await expect(cards(page)).toHaveCount(plansOf(type).length);
  }
  await page.locator('.js-access-filter [data-access="rail"]').click();
  await page.locator('.js-station-toggle [data-station="上野"]').click();
  const ueno = plansOf('rail').filter((p) => p.baseStations.includes('上野'));
  await expect(cards(page)).toHaveCount(ueno.length);

  await page.locator('.js-feature-filter [data-feature="longride"]').click();
  const longride = FEATURES.find((f) => f.id === 'longride');
  await expect(cards(page)).toHaveCount(ueno.filter((p) => longride?.picks.some((x) => x.plan === p.id)).length);

  // クイックフィルタを押すと「すべて」に戻る
  await page.locator('.quick-filter-btn[data-quick="now"]').click();
  await expect(page.locator('.js-access-filter .filter-btn--active')).toHaveText('すべて');
});

test('「1日」「午後休」は、発駅・月・特集・乗り換えと重ねて絞り込める', async ({ page }) => {
  await open(page);
  await expect(page.locator('.js-type-filter .filter-btn')).toHaveText(['すべて', '1日（全休）', '午後休']);

  await page.locator('.js-type-filter [data-type="午後休"]').click();
  let expected = PLANS.filter((p) => p.type === '午後休');
  await expect(cards(page)).toHaveCount(expected.length);

  await page.locator('.js-station-toggle [data-station="新宿"]').click();
  expected = expected.filter((p) => p.baseStations.includes('新宿'));
  await expect(cards(page)).toHaveCount(expected.length);

  await page.locator('.js-access-filter [data-access="rail"]').click();
  expected = expected.filter((p) => accessType(p) === 'rail');
  await expect(cards(page)).toHaveCount(expected.length);

  await page.locator('.js-month-filter [data-month="2"]').click();
  expected = expected.filter((p) => p.targetMonth.includes(2));
  await expect(cards(page)).toHaveCount(expected.length);

  await page.locator('.js-access-filter [data-access="all"]').click();
  await page.locator('.js-month-filter [data-month="all"]').click();
  await page.locator('.js-feature-filter [data-feature="budget"]').click();
  const budget = FEATURES.find((f) => f.id === 'budget');
  const half = PLANS.filter((p) => p.type === '午後休' && p.baseStations.includes('新宿'));
  await expect(cards(page)).toHaveCount(half.filter((p) => budget?.picks.some((x) => x.plan === p.id)).length);
});
