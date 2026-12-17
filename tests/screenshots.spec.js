// 375px screenshots: every tab, office sheet, photo viewer, Rivals sheet, Settings
// in light/dark and EN/KN. Output to docs/screenshots/.
import { test } from '@playwright/test';

const OUT = '../docs/screenshots';

test.use({ viewport: { width: 375, height: 812 } });

async function setup(page, theme, lang) {
  await page.goto('/');
  // Splash screen (brand moment) removes itself in ≤2s; wait it out.
  await page.locator('#splash').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
  // First-run tutorial overlay intercepts all taps: dismiss it like a real user would.
  const skip = page.locator('#btnTSkip');
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.waitForTimeout(500);
  // Set theme
  if (theme === 'dark') {
    await page.click('[data-tab="settings"]');
    await page.check('#themeToggle');
    await page.waitForTimeout(500);
  }
  // Set language
  if (lang === 'kn') {
    await page.click('[data-tab="settings"]');
    await page.click('#langToggle');
    await page.waitForTimeout(500);
  }
}

for (const theme of ['light', 'dark']) {
  for (const lang of ['en', 'kn']) {
    const tag = `${theme}-${lang}`;
    
    test(`screenshots ${tag} - tabs`, async ({ page }) => {
      await setup(page, theme, lang);
      for (const tab of ['explore', 'passport', 'circuits', 'rivals', 'settings']) {
        await page.click(`[data-tab="${tab}"]`);
        await page.waitForTimeout(800);
        await page.screenshot({ path: `${OUT}/${tag}-tab-${tab}.png` });
      }
    });

    test(`screenshots ${tag} - office sheet`, async ({ page }) => {
      await setup(page, theme, lang);
      await page.click('[data-tab="explore"]');
      await page.waitForTimeout(1000);
      // Centred overview clusters nearly every pin, and the first free pin can
      // sit under the header card. Zoom in, then click a pin whose centre
      // actually receives pointer events.
      await page.evaluate(() => map.setView([12.87, 74.84], 11, { animate: false }));
      await page.waitForTimeout(800);
      const pin = await page.evaluate(() => {
        for (const el of document.querySelectorAll('.mk:not(.mk-cluster)')) {
          const r = el.getBoundingClientRect();
          const x = r.left + r.width / 2, y = r.top + r.height / 2;
          const hit = document.elementFromPoint(x, y);
          if (hit && (hit === el || el.contains(hit))) return { x, y };
        }
        return null;
      });
      if (!pin) throw new Error('no clickable map pin found');
      await page.mouse.click(pin.x, pin.y);
      await page.waitForTimeout(1000);
      await page.screenshot({ path: `${OUT}/${tag}-office-sheet.png` });
    });
  }
}
