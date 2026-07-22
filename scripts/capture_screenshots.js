const fs = require('fs');
const path = require('path');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function capture() {
  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await sleep(2000);

  const imgDir = path.join(__dirname, '../public/images');
  if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });

  // 1. Overview Tab
  await page.screenshot({ path: path.join(imgDir, 'overview-tab.png') });
  console.log('Saved overview-tab.png');

  // 2. Line Explanation Tab
  let tabs = await page.$$('button');
  for (const tab of tabs) {
    const text = await page.evaluate(el => el.textContent, tab);
    if (text && text.includes('Line Explanation')) {
      await tab.click();
      await sleep(1500);
      await page.screenshot({ path: path.join(imgDir, 'line-explanation.png') });
      console.log('Saved line-explanation.png');
      break;
    }
  }

  // 3. Workflow Diagrams Tab
  tabs = await page.$$('button');
  for (const tab of tabs) {
    const text = await page.evaluate(el => el.textContent, tab);
    if (text && text.includes('Workflow Diagrams')) {
      await tab.click();
      await sleep(1500);
      await page.screenshot({ path: path.join(imgDir, 'workflow-diagram.png') });
      console.log('Saved workflow-diagram.png');
      break;
    }
  }

  // 4. Runtime Stepper Tab
  tabs = await page.$$('button');
  for (const tab of tabs) {
    const text = await page.evaluate(el => el.textContent, tab);
    if (text && text.includes('Runtime Stepper')) {
      await tab.click();
      await sleep(1500);
      await page.screenshot({ path: path.join(imgDir, 'runtime-stepper.png') });
      console.log('Saved runtime-stepper.png');
      break;
    }
  }

  await browser.close();
  console.log('Successfully captured all screenshots!');
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});
