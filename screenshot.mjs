import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const url = 'file://' + join(__dirname, 'index.html');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx     = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const page = await ctx.newPage();

  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

  // Let images settle
  await page.waitForTimeout(3000);

  // ── Full page ──────────────────────────────────────────────────────
  await page.screenshot({
    path: join(__dirname, 'screenshots/01-full-page.png'),
    fullPage: true,
  });

  // ── Hero (viewport) ────────────────────────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: join(__dirname, 'screenshots/02-hero.png') });

  // ── Trust bar ──────────────────────────────────────────────────────
  const trustBar = page.locator('#trust-bar');
  await trustBar.screenshot({ path: join(__dirname, 'screenshots/03-trust-bar.png') });

  // ── About ──────────────────────────────────────────────────────────
  const about = page.locator('#about');
  await about.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await about.screenshot({ path: join(__dirname, 'screenshots/04-about.png') });

  // ── Practice areas ─────────────────────────────────────────────────
  const practice = page.locator('#practice');
  await practice.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await practice.screenshot({ path: join(__dirname, 'screenshots/05-practice.png') });

  // ── CTA ────────────────────────────────────────────────────────────
  const cta = page.locator('#cta');
  await cta.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await cta.screenshot({ path: join(__dirname, 'screenshots/06-cta.png') });

  // ── Footer ─────────────────────────────────────────────────────────
  const footer = page.locator('#footer');
  await footer.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await footer.screenshot({ path: join(__dirname, 'screenshots/07-footer.png') });

  // ── Mobile hero ────────────────────────────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: join(__dirname, 'screenshots/08-mobile-hero.png') });

  await browser.close();
  console.log('Screenshots saved to screenshots/');
})();
