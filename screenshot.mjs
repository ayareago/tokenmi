import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname  = path.dirname(fileURLToPath(import.meta.url));
const htmlPath   = `file:///${__dirname.replace(/\\/g, '/')}/dist/ui.html`;
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless:       true,
  args:           ['--no-sandbox', '--disable-setuid-sandbox'],
});

async function shot(name, setup) {
  const page = await browser.newPage();
  await page.setViewport({ width: 320, height: 560, deviceScaleFactor: 2 });
  await page.goto(htmlPath, { waitUntil: 'networkidle0' });
  if (setup) await setup(page);
  await page.screenshot({ path: `preview-${name}.png` });
  console.log(`✓ preview-${name}.png`);
  await page.close();
}

// 1 — Splash (default state)
await shot('splash');

// 2 — Detecting (set status via Zustand store exposed on window)
await shot('detecting', async (page) => {
  await page.evaluate(() => {
    // @ts-ignore
    if (window.__store) window.__store.getState().setStatus('detecting');
  });
  await new Promise(r => setTimeout(r, 200));
});

// 3 — Ready with mock data
await shot('ready', async (page) => {
  await page.evaluate(() => {
    const mockDS = {
      meta: { figmaFileName: 'My Design System', figmaFileKey: 'abc', exportedAt: new Date().toISOString(), pluginVersion: '1.0.0', hasVariables: false },
      colors: [
        { name: 'brand/primary', figmaId: '1', type: 'solid', hex: '#7C3AED', hexAlpha: undefined, hsl: 'hsl(264,76%,57%)', rgb: 'rgb(124,58,237)', opacity: 1 },
        { name: 'brand/secondary', figmaId: '2', type: 'solid', hex: '#8B5CF6', hsl: 'hsl(258,90%,66%)', rgb: 'rgb(139,92,246)', opacity: 1 },
        { name: 'neutral/900', figmaId: '3', type: 'solid', hex: '#111113', hsl: 'hsl(240,4%,7%)', rgb: 'rgb(17,17,19)', opacity: 1 },
        { name: 'neutral/100', figmaId: '4', type: 'solid', hex: '#F4F4F5', hsl: 'hsl(240,5%,96%)', rgb: 'rgb(244,244,245)', opacity: 1 },
        { name: 'success', figmaId: '5', type: 'solid', hex: '#10B981', hsl: 'hsl(160,84%,39%)', rgb: 'rgb(16,185,129)', opacity: 1 },
        { name: 'error', figmaId: '6', type: 'solid', hex: '#EF4444', hsl: 'hsl(0,84%,60%)', rgb: 'rgb(239,68,68)', opacity: 1 },
      ],
      typography: [], spacing: [], radius: [], shadows: [], opacity: [], components: [], variables: [], warnings: [],
    };
    // @ts-ignore
    if (window.__store) window.__store.getState().setDesignSystem(mockDS);
  });
  await new Promise(r => setTimeout(r, 200));
});

await browser.close();
console.log('\nDone. Screenshots saved.');
