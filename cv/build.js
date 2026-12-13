// Render cv.html to Sabrina_Meninno_CV.pdf (A4) with Playwright/Chromium.
// Usage: node cv/build.js
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'cv.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(__dirname, 'Sabrina_Meninno_CV.pdf'),
    preferCSSPageSize: true, printBackground: true });
  await browser.close();
})();
