// Run after npm run build with playwright-core and a local CHROME_PATH.
// The preview runner can supply @sparticuz/chromium when Chrome is not installed.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright-core');

async function run() {
  const binary = process.env.CHROME_PATH ? null : (await import('@sparticuz/chromium')).default;
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || await binary.executablePath(),
    args: binary ? binary.args : []
  });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2 });
    const root = path.resolve(__dirname, '../_site');
    const origin = 'https://www.callteam.ca';
    // Only render local output. Do not send analytics or booking events.
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.origin !== origin) return route.abort();
      const file = path.resolve(root, '.' + u.pathname + (u.pathname.endsWith('/') ? 'index.html' : ''));
      if (!file.startsWith(root + path.sep)) return route.abort();
      try { await fs.access(file); } catch { return route.abort(); }
      return route.fulfill({path: file});
    });
    await page.goto(origin + '/services/trade-mission-b2b-matchmaking/');
    await page.locator('main .schedule').waitFor();
    for (const scale of [1, 1.25]) {
      for (const width of [320, 342, 360, 390, 412, 430, 684, 768, 820, 1024, 1280, 1440]) {
        await page.setViewportSize({width, height: 900});
        const result = await page.evaluate(async ({scale, width}) => {
          document.documentElement.style.fontSize = scale === 1 ? '' : '125%';
          await document.fonts.ready;
          const card = document.querySelector('main .schedule');
          const bounds = card.getBoundingClientRect();
          const color = node => getComputedStyle(node).backgroundColor;
          function luminance(rgb) {
            const [r,g,b] = rgb.match(/[\d.]+/g).map(x => Number(x)/255)
              .map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
            return .2126*r + .7152*g + .0722*b;
          }
          const fields = Array.from(card.querySelectorAll('.slot b, .slot span'));
          function contrast(el) {
            let parent = el;
            while (parent !== card && color(parent) === 'rgba(0, 0, 0, 0)') parent = parent.parentElement;
            const bg = color(parent);
            const a = luminance(getComputedStyle(el).color), b = luminance(bg);
            const r = el.getBoundingClientRect();
            return {text: el.innerText, uniform: bg === color(card), ratio: (Math.max(a,b)+.05)/(Math.min(a,b)+.05),
              fits: r.width>0 && r.height>0 && r.left>=bounds.left && r.right<=bounds.right &&
                r.bottom<=bounds.bottom && el.scrollWidth<=el.clientWidth+1};
          }
          const measured = fields.map(contrast);
          // Negative control: recreate the original shared class collision in this test tab.
          let detected = true;
          if (width === 342 && scale === 1) {
            const detail = card.querySelector('.slot > :last-child');
            detail.classList.add('who');
            detected = contrast(detail.querySelector('b')).ratio < 4.5;
            detail.classList.remove('who');
          }
          return {measured, detected, overflow: document.documentElement.scrollWidth > width,
            brand: getComputedStyle(card.querySelector('h2')).fontFamily.includes('Archivo') &&
              getComputedStyle(card.querySelector('.delegate')).fontFamily.includes('Inter') &&
              getComputedStyle(document.querySelector('main h1 span')).color === 'rgb(255, 90, 31)',
            tracked: document.querySelectorAll('main a[data-booking-placement][href*="utm_content"]').length};
        }, {scale, width});
        const context = JSON.stringify({width, scale, result});
        assert.equal(result.measured.length, 12, context);
        assert(result.measured.every(x => x.text && x.uniform && x.fits && x.ratio >= 4.5), context);
        assert(result.detected && !result.overflow && result.brand && result.tracked === 3, context);
        console.log(width, scale, 'minimum contrast', Math.min(...result.measured.map(x=>x.ratio)).toFixed(2));
      }
    }
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode=1; });
