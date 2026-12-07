// Run `npm run build && npm run preview` first, then `npm test`.
import { chromium } from 'playwright';
const URL = process.env.URL || 'http://localhost:4173';
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('console', m => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', e => errors.push(e.message));
const results = [];
const cards = () => page.locator('.card').count();
const reset = () => page.locator('.filters button').click();
const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
async function test(id, name, expected, fn) {
  try { const actual = await fn(); results.push([id, name, expected, String(actual), String(actual) === expected ? 'PASS' : 'FAIL']); }
  catch (e) { results.push([id, name, expected, e.message.split('\n')[0], 'FAIL']); }
}
await page.goto(URL); await page.locator('.card').first().waitFor();
await test('T01', 'Initial load card count', '6', cards);
await test('T02', 'Blank (spaces only) search', '6', async () => { await page.fill('#search', '   '); return cards(); });
await test('T03', 'Mixed-case search "iNtErN"', '2', async () => { await page.fill('#search', 'iNtErN'); return cards(); });
await test('T04', 'Search + type + location combine', '1', async () => { await page.selectOption('#type', 'Internship'); await page.selectOption('#location', 'Delhi'); return cards(); });
await test('T05', 'No-match empty state', 'No opportunities match these filters.', async () => { await page.fill('#search', 'zzzz'); return page.locator('.empty p').innerText(); });
await test('T06', 'Clear filters', '6', async () => { await reset(); return cards(); });
await test('T07', 'Saved-only with nothing saved', 'You have not saved anything yet.', async () => { await page.check('#savedOnly'); const t = await page.locator('.empty p').innerText(); await reset(); return t; });
await test('T08', 'Saved item survives reload', '1', async () => { await page.getByRole('button', { name: /^Save Frontend/ }).click(); await page.reload(); await page.locator('.card').first().waitFor(); await page.check('#savedOnly'); const n = await cards(); await reset(); return n; });
await test('T09', 'Keyboard: Enter opens, Escape returns focus', 'open-s2', async () => { await page.focus('#open-s2'); await page.keyboard.press('Enter'); await page.locator('.detail').waitFor(); await page.keyboard.press('Escape'); await page.waitForTimeout(100); return page.evaluate(() => document.activeElement.id); });
await test('T10', 'Keyboard: Tab reaches all card buttons', '12', async () => { await page.focus('#search'); const seen = new Set(); for (let i = 0; i < 30; i++) { await page.keyboard.press('Tab'); const l = await page.evaluate(() => document.activeElement.closest('.card') && document.activeElement.getAttribute('aria-label')); if (l) seen.add(l); } return seen.size; });
for (const [id, width] of [['T11', 320], ['T12', 390]]) {
  await test(id, `No horizontal overflow at ${width}px, long title open`, 'true', async () => { await page.setViewportSize({ width, height: 800 }); await page.click('#open-s5'); const ok = await noOverflow(); await page.screenshot({ path: `docs/phone-${width}.png`, fullPage: true }); await page.getByRole('button', { name: 'Close details' }).click(); return ok; });
}
await test('T15', 'Phone: list hidden while detail open; closing returns focus', 'false,open-s6', async () => { await page.click('#open-s6'); const shown = await page.locator('.cards').isVisible(); await page.getByRole('button', { name: 'Close details' }).click(); await page.waitForTimeout(100); return `${shown},${await page.evaluate(() => document.activeElement.id)}`; });
await page.setViewportSize({ width: 1280, height: 800 }); await page.click('#open-s1'); await page.screenshot({ path: 'docs/desktop.png', fullPage: true });
await test('T13', 'Corrupt saved data does not crash', '6', async () => { await page.evaluate(() => localStorage.setItem('saved-opportunities', '{bad')); await page.reload(); await page.locator('.card').first().waitFor(); return cards(); });
await test('T14', 'Console errors during run', '0', async () => errors.length);
await browser.close();
const csv = [['Test ID', 'Steps', 'Expected', 'Actual evidence', 'Result'], ...results].map(r => r.map(c => `"${c.replaceAll('"', '""')}"`).join(',')).join('\n');
(await import('fs')).writeFileSync('docs/test-results.csv', csv + '\n');
console.log(csv);
process.exit(results.some(r => r[4] === 'FAIL') ? 1 : 0);
