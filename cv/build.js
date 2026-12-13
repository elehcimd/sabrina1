// Render the CV and the expertise statement to PDF (A4) with Playwright/Chromium.
// Usage: node cv/build.js
const path = require('path');
const { chromium } = require('playwright');
const docs = [
  ['cv.html', 'Sabrina_Meninno_CV.pdf'],
  ['statement.html', 'Sabrina_Meninno_REAP_Expertise_Statement.pdf'],
];
(async () => {
  const browser = await chromium.launch();
  for (const [src, out] of docs) {
    const page = await browser.newPage();
    await page.goto('file://' + path.join(__dirname, src), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(__dirname, out), preferCSSPageSize: true, printBackground: true });
    await page.close();
  }
  await browser.close();
})();
