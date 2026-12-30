import { expect, test } from '@playwright/test';

test('the language links switch between French and English', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await page.getByRole('link', { name: 'EN – English' }).click();
  await expect(page).toHaveURL('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'FR – Français' }).click();
  await expect(page).toHaveURL('/');
});

test('the theme follows the system until the visitor picks one', async ({
  page,
}) => {
  const html = page.locator('html');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/en/');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('the theme choice is kept on other pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/en/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.goto('/en/swirl-cloud/');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(
    page.getByRole('button', { name: 'Light mode', pressed: true }),
  ).toBeVisible();
});

test('the chat contacts Odoo only once the visitor opens it', async ({
  page,
}) => {
  const odooRequests: string[] = [];
  // Never reach the production Odoo from tests.
  await page.route('https://odoo.swirlit.dev/**', (route) => {
    odooRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/en/swirl-cloud/');
  const launcher = page.getByRole('button', { name: /Chat with us/ });
  await expect(launcher).toBeVisible();
  expect(odooRequests).toEqual([]);
  await launcher.click();
  await expect(page.getByRole('region', { name: 'Live chat' })).toBeVisible();
  await expect(page.locator('iframe.chat-frame')).toHaveAttribute(
    'src',
    'https://odoo.swirlit.dev/platform_crm_intake/chat/1?lang=en&open=1',
  );
  await expect.poll(() => odooRequests.length).toBeGreaterThan(0);
});

test('a printed guide keeps only the article, in light colours', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' });
  await page.goto('/en/resources/nis2-checklist/');
  await expect(page.locator('h1')).toBeVisible();
  for (const chrome of ['.header', '.footer', '.chat-launcher'])
    await expect(page.locator(chrome)).toBeHidden();
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
});

test('the Swirl Cloud menu groups the product pages and regulation guides', async ({
  browser,
}) => {
  // A native popover: it works on pages that load no JavaScript of their own.
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/resources/');
  const menu = page.getByRole('navigation', { name: 'Swirl Cloud menu' });
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Swirl Cloud' }).click();
  await expect(menu).toBeVisible();
  for (const name of [
    /Overview/,
    /How it works/,
    /Security and compliance/,
    /Sovereignty/,
    /Trust center/,
    /Regulation guides/,
  ])
    await expect(menu.getByRole('link', { name })).toBeVisible();
  await menu.getByRole('link', { name: /Security and compliance/ }).click();
  await expect(page).toHaveURL(/\/en\/swirl-cloud\/security-compliance\/$/);
  // The Swirl Cloud pages share tabs, the current one marked.
  const tabs = page.getByRole('navigation', { name: 'Swirl Cloud pages' });
  await expect(tabs.getByRole('link', { name: 'Security' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await tabs.getByRole('link', { name: 'Sovereignty' }).click();
  await expect(page).toHaveURL(/\/en\/swirl-cloud\/sovereignty\/$/);
  await context.close();
});

test('the sovereign AI ROI calculator scales server count and updates savings', async ({
  page,
}) => {
  await page.goto('/en/swirl-cloud/sovereign-ai/');
  const calculator = page.locator('.ai-roi');
  await calculator.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island:not([ssr]) .ai-roi')).toBeVisible();
  const results = calculator.locator('.ai-roi-results');
  // Default: 25 users on IDE coding agents & RAG -> 2 standard servers (€2,300/mo)
  await expect(results).toContainText('2 servers');
  await expect(results).toContainText('€2,300');
  // 5 users -> 1 server (€1,150/mo) and already saves vs commercial (€1,410/mo)
  await calculator
    .getByRole('button', { name: '5 users', exact: true })
    .click();
  await expect(results).toContainText('1 server');
  await expect(results).toContainText('€1,150');
  await expect(results).toContainText('Estimated savings:');
  // 100 users -> 5 standard servers (€5,750/mo), or 3 high-throughput servers (€7,350/mo)
  await calculator
    .getByRole('button', { name: '100 users', exact: true })
    .click();
  await expect(results).toContainText('5 servers');
  await expect(results).toContainText('€5,750');
  await calculator
    .getByRole('button', { name: /High-throughput EU GPU node/ })
    .click();
  await expect(results).toContainText('3 servers');
  await expect(results).toContainText('€7,350');
});
