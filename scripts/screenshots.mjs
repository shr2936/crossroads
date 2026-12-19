// Regenerates docs/screenshots. Run after "npm run build".
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const server = await preview({ preview: { port: 8193, strictPort: true } });
const browser = await chromium.launch();
const url = 'http://localhost:8193/';
const shot = (page, name, fullPage = false) => page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage });

const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
const decide = async (option) => {
  await page.locator('input[name=option]').nth(option).check();
  await page.locator('input[name=why]').first().check();
  await page.getByRole('button', { name: 'Decide' }).click();
};
const next = () => page.getByRole('button', { name: 'Continue' }).click();

await page.goto(url);
await shot(page, 'home', true);
await page.goto(url + '#/gandhi');
await page.getByRole('button', { name: 'Step into their place' }).click();
await shot(page, 'decision', true);
await decide(1);
await shot(page, 'reveal', true);
await next();
await decide(0); await next();
await decide(0); await next();
await decide(0); await next();
await shot(page, 'conclusion', true);

const phone = await browser.newPage({ viewport: { width: 375, height: 760 }, deviceScaleFactor: 2 });
await phone.goto(url + '#/petrov');
await phone.getByRole('button', { name: 'Step into their place' }).click();
await shot(phone, 'phone');


await browser.close();
await new Promise((done) => server.httpServer.close(done));
