import { test, expect, type Page } from '@playwright/test';

const routes = ['/', '/projects/auditbert-vn'];
const sizes = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
const themes = ['light', 'dark'] as const;

async function openPage(page: Page, route: string, theme: typeof themes[number]) {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
  await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
  await page.goto(route);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

for (const size of sizes) {
  for (const theme of themes) {
    for (const route of routes) {
      test(`overflow ${size.width} ${theme} ${route}`, async ({ page }) => {
        await page.setViewportSize(size);
        await openPage(page, route, theme);
        await page.evaluate(() => document.fonts.ready);
        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          htmlOverflowX: getComputedStyle(document.documentElement).overflowX,
          bodyOverflowX: getComputedStyle(document.body).overflowX,
        }));
        console.log(JSON.stringify({ size, theme, route, ...dimensions }));
        expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
        expect(dimensions.htmlOverflowX).not.toBe('hidden');
        expect(dimensions.bodyOverflowX).not.toBe('hidden');
      });
    }
  }
}

for (const size of sizes.slice(0, 2)) {
  for (const theme of themes) {
    for (const route of routes) {
      test(`touch targets ${size.width} ${theme} ${route}`, async ({ page }) => {
        await page.setViewportSize(size);
        await openPage(page, route, theme);
        const measure = async (state: string) => {
          const targets = page.locator('a[href], button, [role="button"], input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])');
          const failures: object[] = [];
          let count = 0;
          for (const target of await targets.all()) {
            if (!(await target.isVisible())) continue;
            const box = await target.boundingBox();
            if (!box) continue;
            count++;
            if (box.width < 44 || box.height < 44) {
              failures.push({ text: (await target.innerText()).trim().slice(0, 60),
                label: await target.getAttribute('aria-label'), width: box.width, height: box.height });
            }
          }
          console.log(JSON.stringify({ size, theme, route, state, count, failures }));
          expect.soft(failures, state).toEqual([]);
        };
        await measure('closed');
        await page.getByTestId('mobile-menu-toggle').click();
        await measure('open');
      });
    }
  }
}

test('theme and event handlers survive client navigation in both directions', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('/');
  await page.evaluate(() => {
    const w = window as any;
    w.__swaps = [];
    document.addEventListener('astro:before-swap', (event: any) => {
      const root = event.newDocument.documentElement;
      w.__swaps.push({ phase: 'before', dark: root.classList.contains('dark'),
        colorScheme: root.style.colorScheme, themeColor: event.newDocument.querySelector('meta[name="theme-color"]')?.content });
    });
    document.addEventListener('astro:after-swap', () => {
      const root = document.documentElement;
      w.__swaps.push({ phase: 'after', dark: root.classList.contains('dark'),
        colorScheme: root.style.colorScheme, themeColor: document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content });
    });
  });
  const toggle = page.getByTestId('theme-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#09090B');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');
  await page.locator('a[href="/projects/auditbert-vn"]').first().click();
  await expect(page).toHaveURL(/\/projects\/auditbert-vn\/?$/);
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  const copy = page.getByTestId('copy-email-button');
  await expect(copy).toHaveAttribute('data-copy-email', 'phucphamk6@gmail.com');
  await copy.click();
  await expect(copy).toContainText('Copied!');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('phucphamk6@gmail.com');
  await toggle.click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await toggle.click();
  await page.getByRole('link', { name: 'Back to projects' }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('copy-email-button').click();
  await expect(page.getByTestId('copy-email-button')).toContainText('Copied!');
  const swaps = await page.evaluate(() => (window as any).__swaps);
  console.log(JSON.stringify({ swaps, errors }));
  expect(swaps).toHaveLength(4);
  for (const swap of swaps) {
    expect(swap.dark).toBe(true);
    expect(swap.colorScheme).toBe('dark');
    expect(swap.themeColor.toLowerCase()).toBe('#09090b');
  }
  expect(errors).toEqual([]);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('mobile drawer locks scrolling, traps focus and closes on Escape and links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await openPage(page, '/', 'dark');
  const toggle = page.getByTestId('mobile-menu-toggle');
  const drawer = page.locator('#mobile-menu');
  await toggle.click();
  await expect(drawer).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  const box = await drawer.boundingBox();
  expect(box!.y + box!.height).toBeLessThanOrEqual(812);
  const links = drawer.locator('a[href]');
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(links.last()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(toggle).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  await toggle.click();
  await drawer.getByRole('link', { name: 'About' }).click();
  await expect(drawer).toBeHidden();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  await page.locator('a[href="/projects/auditbert-vn"]').first().click();
  await expect(page).toHaveURL(/\/projects\/auditbert-vn\/?$/);
  await toggle.click();
  await expect(drawer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('modal drawer keeps keyboard focus inside the dialog', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByTestId('mobile-menu-toggle').click();
  await page.keyboard.press('Shift+Tab');
  const inside = await page.locator('#mobile-menu').evaluate(menu => menu.contains(document.activeElement));
  expect(inside, 'aria-modal dialog should contain the active element').toBe(true);
});

test('theme survives client navigation when storage is unavailable', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage unavailable', 'SecurityError'); },
    });
  });
  await page.goto('/');
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.locator('a[href="/projects/auditbert-vn"]').first().click();
  await expect(page).toHaveURL(/\/projects\/auditbert-vn\/?$/);
  await expect(page.locator('html')).toHaveClass(/dark/);
});



for (const scheme of themes) {
  test(`system ${scheme} preference and persisted override`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
    const override = scheme === 'dark' ? 'light' : 'dark';
    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', override);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', override);
  });
}
