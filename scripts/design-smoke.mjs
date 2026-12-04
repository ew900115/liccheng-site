import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
const base = process.env.QA_URL || 'http://127.0.0.1:4321/';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];
const sizes = [
  { name:'desktop', width:1440, height:900 },
  { name:'laptop', width:1024, height:768 },
  { name:'tablet', width:768, height:1024 },
  { name:'mobile', width:390, height:844 }
];
for (const size of sizes) {
  const page = await browser.newPage({ viewport: { width:size.width, height:size.height }, deviceScaleFactor:1 });
  page.on('pageerror', error => errors.push(size.name + ': script ' + error.message));
  const response = await page.goto(base, { waitUntil:'networkidle' });
  if (!response || response.status() >= 400) errors.push(size.name + ': HTTP ' + response?.status());
  await page.screenshot({ path: 'artifacts/' + size.name + '.png', fullPage: true, animations:'disabled' });
  const state = await page.evaluate(() => ({
    heading: document.querySelector('h1')?.textContent?.trim(),
    scrollWidth:document.documentElement.scrollWidth,
    viewport:innerWidth,
    header:!!document.querySelector('.site-header'),
    hero:!!document.querySelector('.taste-hero'),
    form:!!document.querySelector('#intake-form'),
    footer:!!document.querySelector('footer')
  }));
  if (!state.heading?.includes('工業電路板')) errors.push(size.name + ': missing primary heading');
  if (state.scrollWidth > state.viewport + 2) errors.push(size.name + ': horizontal overflow ' + state.scrollWidth + '/' + state.viewport);
  if (!state.header || !state.hero || !state.form || !state.footer) errors.push(size.name + ': missing essential section');
  console.log(size.name,JSON.stringify(state));
  if (size.name === 'mobile') {
    await page.locator('.menu-toggle').click();
    if (await page.locator('.menu-toggle').getAttribute('aria-expanded') !== 'true') errors.push('mobile: menu not expanded');
    await page.locator('.site-header nav a[href="#services"]').click();
    if (await page.locator('.menu-toggle').getAttribute('aria-expanded') !== 'false') errors.push('mobile: menu not closed after navigation');
  }
  if (size.name === 'desktop') {
    await page.locator('[data-taste-filter="PCB板"]').click();
    const visible = await page.locator('[data-taste-category]:visible').count();
    if (visible !== 3) errors.push('desktop: filter expected 3 PCB results, got ' + visible);
    await page.locator('[data-taste-filter="all"]').click();
    await page.locator('.taste-example summary').first().click();
    if (!(await page.locator('.taste-example').first().evaluate(el => el.open))) errors.push('desktop: example did not expand');
    await page.locator('select[name="service"]').selectOption({ label:'電路板檢測維修' });
    await page.locator('input[name="item"]').fill('測試用控制板');
    await page.locator('select[name="delivery"]').selectOption({ label:'先電話洽詢' });
    await page.locator('input[name="contact"]').fill('測試');
    await page.locator('input[name="phone"]').fill('0912000000');
    await page.locator('#intake-form button[type="submit"]').click();
    if (!(await page.locator('#summary-panel').isVisible())) errors.push('desktop: summary not shown');
    if (!(await page.locator('#summary-text').textContent())?.includes('尚未送出')) errors.push('desktop: missing no-submit disclosure');
  }
  await page.close();
}
await browser.close();
if (errors.length) { console.error('Visual smoke FAIL\n' + errors.join('\n'));process.exitCode=1; }
else console.log('Visual smoke PASS: four viewports, filters, mobile nav, form summary');