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

test('TASK-006 floating pill navbar renders 4 items with sliding indicator and AI mascot', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'light');
  const desktopNav = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(desktopNav).toBeVisible();
  for (const label of ['Home', 'About', 'Portfolio', 'Contact']) {
    await expect(desktopNav.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
  await expect(page.locator('[data-nav-mascot]')).toBeVisible();
  await desktopNav.getByRole('link', { name: 'Portfolio', exact: true }).click();
  await expect(desktopNav.getByRole('link', { name: 'Portfolio', exact: true })).toHaveAttribute('data-active', 'true');
});

test('TASK-008 river hero layers, preload, fixed navbar and reduced-motion fallback', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'dark');

  const hero = page.locator('#home');
  const heroBox = await hero.boundingBox();
  expect(heroBox).not.toBeNull();
  expect(heroBox!.width).toBeGreaterThanOrEqual(1280);
  expect(heroBox!.height).toBeGreaterThanOrEqual(799);

  const bg = hero.locator('img[src="/images/hero-river-bg.webp"]');
  await expect(bg).toBeVisible();
  await expect(bg).toHaveAttribute('fetchpriority', 'high');

  // Two screen-blended shimmer layers over the river.
  await expect(hero.locator('[data-hero-shimmer]')).toHaveCount(2);
  await expect(hero.locator('img[src="/images/hero-river-shimmer.webp"]')).toHaveCount(2);

  // Foreground tree cutouts (anhcay.webp) are real images with the 1000:1080 layer ratio.
  const treeLeft = hero.locator('[data-hero-tree-left]');
  const treeRight = hero.locator('[data-hero-tree-right]');
  await expect(treeLeft.locator('img[src="/images/hero-tree-left.webp"]')).toBeVisible();
  await expect(treeRight.locator('img[src="/images/hero-tree-right.webp"]')).toBeVisible();
  const leftBox = await treeLeft.boundingBox();
  const rightBox = await treeRight.boundingBox();
  expect(leftBox).not.toBeNull();
  expect(rightBox).not.toBeNull();
  expect(leftBox!.width / leftBox!.height).toBeCloseTo(1000 / 1080, 2);
  expect(rightBox!.width / rightBox!.height).toBeCloseTo(1000 / 1080, 2);
  expect(leftBox!.x).toBeLessThan(0);
  expect(rightBox!.x + rightBox!.width).toBeGreaterThan(1280);
  await expect(hero.locator('img[src="/images/hero-sunset-bg.webp"], img[src="/images/hero-skyline-fg.webp"]')).toHaveCount(0);

  const preload = page.locator('link[rel="preload"][as="image"][href="/images/hero-river-bg.webp"]');
  await expect(preload).toHaveAttribute('fetchpriority', 'high');
  await expect(preload).toHaveAttribute('imagesrcset', /hero-river-bg-1280\.webp 1280w/);

  const heading = page.locator('#hero-heading');
  await expect(heading).toContainText('WELCOME TO');
  await expect(heading).toContainText('MY PORTFOLIO');
  await expect(hero).toContainText('MINH PHÚC · AI · SECURITY · BACKEND');
  await expect(hero.locator('[data-hero-enter]')).toHaveAttribute('href', '#intro');

  const cue = page.getByTestId('hero-scroll-cue');
  await expect(cue).toHaveAttribute('href', '#intro');
  const cueBox = await cue.boundingBox();
  expect(cueBox!.width).toBeGreaterThanOrEqual(44);
  expect(cueBox!.height).toBeGreaterThanOrEqual(44);

  const header = page.locator('header').first();
  expect(await header.evaluate((el) => getComputedStyle(el).position)).toBe('fixed');

  // Reduced motion: parallax, shimmer and tree push are disabled and transforms stay reset.
  await expect(hero).toHaveAttribute('data-motion', 'reduced');
  const transforms = await hero.evaluate((el) => ({
    bg: (el.querySelector('[data-hero-bg]') as HTMLElement).style.transform,
    treeLeft: (el.querySelector('[data-hero-tree-left]') as HTMLElement).style.transform,
    treeRight: (el.querySelector('[data-hero-tree-right]') as HTMLElement).style.transform,
    title: (el.querySelector('[data-hero-title]') as HTMLElement).style.transform,
  }));
  expect(transforms).toEqual({ bg: '', treeLeft: '', treeRight: '', title: '' });
  expect(await hero.locator('.hero-bg-img').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  expect(await hero.locator('.hero-shimmer-a').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');

  // Fixed header stays pinned while scrolling and the nav tracks About.
  await page.evaluate(() => window.scrollTo(0, 900));
  const headerBox = await header.boundingBox();
  expect(headerBox!.y).toBeGreaterThanOrEqual(0);
  expect(headerBox!.y).toBeLessThanOrEqual(20);
  await page.locator('[data-nav-link="about"]').click();
  await expect(page.locator('[data-nav-link="about"]')).toHaveAttribute('data-active', 'true');
});

test('TASK-008 hero shimmer animates, trees push inward near center and parallax reacts to scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'no-preference' });
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  await page.goto('/');

  const hero = page.locator('#home');
  await expect(hero).toHaveAttribute('data-motion', 'active');
  const readTransform = (selector: string) =>
    hero.evaluate((el, sel) => (el.querySelector(sel) as HTMLElement).style.transform, selector);
  const readTreeX = async (selector: string) => {
    const transform = await readTransform(selector);
    const match = transform.match(/translate3d\((-?[\d.]+)px/);
    return match ? parseFloat(match[1]) : Number.NaN;
  };

  await expect.poll(() => readTransform('[data-hero-bg]')).toContain('translate3d');
  await expect.poll(() => readTransform('[data-hero-tree-left]')).toContain('translate3d');
  await expect.poll(() => readTransform('[data-hero-tree-right]')).toContain('translate3d');

  // River shimmer layers run continuous CSS animations when motion is allowed.
  await expect
    .poll(() => hero.locator('.hero-shimmer-a').evaluate((el) => getComputedStyle(el).animationName))
    .toBe('heroShimmerA');
  await expect
    .poll(() => hero.locator('.hero-shimmer-b').evaluate((el) => getComputedStyle(el).animationName))
    .toBe('heroShimmerB');
  await expect
    .poll(() => hero.locator('.hero-bg-img').evaluate((el) => getComputedStyle(el).animationName))
    .toBe('heroKenBurns');

  // Rest state: trees are not pushed.
  await expect.poll(async () => Math.abs(await readTreeX('[data-hero-tree-left]'))).toBeLessThan(1);

  // Pointer near the viewport centre pushes both trees gently inward (toward each other).
  await page.mouse.move(640, 400);
  await expect.poll(() => readTreeX('[data-hero-tree-left]')).toBeGreaterThan(12);
  await expect.poll(() => readTreeX('[data-hero-tree-right]')).toBeLessThan(-12);
  const pushedLeft = await readTreeX('[data-hero-tree-left]');
  const pushedRight = await readTreeX('[data-hero-tree-right]');
  expect(pushedLeft).toBeLessThanOrEqual(56);
  expect(pushedRight).toBeGreaterThanOrEqual(-56);
  expect(await readTransform('[data-hero-tree-left]')).toMatch(/scale\(1\.0\d+\)/);

  // Moving the pointer to a corner releases the push.
  await page.mouse.move(24, 780);
  await expect.poll(async () => Math.abs(await readTreeX('[data-hero-tree-left]'))).toBeLessThan(6);

  // Parallax still reacts to pointer + scroll.
  await page.mouse.move(1050, 280);
  await expect.poll(() => readTransform('[data-hero-title]')).toContain('translate3d');
  await page.waitForTimeout(250);
  const titleBeforeScroll = await readTransform('[data-hero-title]');
  const bgBeforeScroll = await readTransform('[data-hero-bg]');
  await page.evaluate(() => window.scrollTo(0, 320));
  await expect.poll(() => readTransform('[data-hero-title]')).not.toBe(titleBeforeScroll);
  await expect.poll(() => readTransform('[data-hero-bg]')).not.toBe(bgBeforeScroll);
});

test('TASK-008 intro section introduces Minh Phúc with facts, chips, CTAs and nav mapping', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'light');

  const hero = page.locator('#home');
  const intro = page.getByTestId('intro-section');
  await expect(intro).toBeVisible();
  expect(await hero.evaluate((el) => {
    let next = el.nextElementSibling;
    while (next && next.tagName === 'SCRIPT') next = next.nextElementSibling;
    return next?.id;
  })).toBe('intro');
  await expect(intro).toHaveAttribute('aria-labelledby', 'intro-heading');

  const heading = page.locator('#intro-heading');
  await expect(heading).toContainText("Hello, I'm");
  await expect(heading).toContainText('Minh Phúc');
  await expect(intro).toContainText('Nice to meet you');
  await expect(intro).toContainText('A curious builder from Vietnam');

  const cards = intro.locator('ul[aria-label="A few things about me"] > li');
  await expect(cards).toHaveCount(3);
  await expect(cards.locator('h3')).toHaveText(['Curious by default', 'Calm under pressure', 'Off the clock']);

  const chips = intro.locator('ul[aria-label="Quick facts"] > li');
  await expect(chips).toHaveText(['Based in Vietnam', 'Coffee-powered', 'Sunset chaser', 'Lifelong learner']);

  const primary = page.getByTestId('intro-primary-cta');
  await expect(primary).toHaveAttribute('href', '#about');
  await expect(primary).toContainText('More about me');
  const secondary = page.getByTestId('intro-secondary-cta');
  await expect(secondary).toHaveAttribute('href', '#contact');
  await expect(secondary).toContainText("Let's talk");
  for (const cta of [primary, secondary]) {
    const box = await cta.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }

  // Reduced motion: content is never hidden by the reveal (even before scrolling into view)
  // and the section background matches the hero fade.
  const reveal = await intro.locator('.intro-reveal').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(reveal).toBe('1');
  const introBg = await intro.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(introBg).toBe('rgb(237, 247, 250)');

  // Scrolling into #intro activates the About nav item (both #intro and #about map to "about").
  await page.evaluate(() => document.getElementById('intro')?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(intro).toHaveAttribute('data-intro-visible', 'true');
  await expect(page.locator('[data-nav-link="about"]')).toHaveAttribute('data-active', 'true');
});

test('TASK-008 clicking the hero flies into the introduction and both triggers work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'no-preference' });
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');

  const hero = page.locator('#home');
  const intro = page.getByTestId('intro-section');
  await expect(hero).toHaveAttribute('data-motion', 'active');
  await expect(hero).toHaveAttribute('data-hero-flying', 'false');

  // Click anywhere on the scene (outside the title link) → fly-in state, then instant jump to #intro.
  await page.mouse.click(150, 420);
  await expect(hero).toHaveAttribute('data-hero-flying', 'true');
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(10);
  const flyingBg = await hero.locator('[data-hero-bg]').evaluate((el) => getComputedStyle(el).transform);
  expect(flyingBg).not.toBe('none');

  await expect(page).toHaveURL(/#intro$/);
  await expect.poll(() => page.evaluate(() => {
    const el = document.getElementById('intro');
    return el ? Math.abs(el.getBoundingClientRect().top) : 999;
  })).toBeLessThan(4);
  await expect(page.locator('#intro-heading')).toBeFocused();
  await expect(hero).toHaveAttribute('data-hero-flying', 'false');
  await expect(page.locator('[data-nav-link="about"]')).toHaveAttribute('data-active', 'true');
  await expect(intro).toHaveAttribute('data-intro-visible', 'true');
  await expect(page.locator('#intro-heading')).toBeVisible();
  const introBg = await intro.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(introBg).toBe('rgb(9, 9, 11)');

  // Scrolling back restores the hero; the title link triggers the same fly-in.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(async () => (await hero.boundingBox())!.y).toBeGreaterThan(-2);
  await page.waitForTimeout(150);
  await page.getByTestId('hero-enter-link').click();
  await expect(hero).toHaveAttribute('data-hero-flying', 'true');
  await expect(page).toHaveURL(/#intro$/);
  await expect(hero).toHaveAttribute('data-hero-flying', 'false');
  await expect(page.locator('#intro-heading')).toBeFocused();

  // The scroll cue also flies in after scrolling back up.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  await page.getByTestId('hero-scroll-cue').click();
  await expect(hero).toHaveAttribute('data-hero-flying', 'true');
  await expect(page).toHaveURL(/#intro$/);
  await expect(hero).toHaveAttribute('data-hero-flying', 'false');
  expect(errors).toEqual([]);
});

test('TASK-008 reduced motion jumps straight to #intro without fly-in or tree push', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'light');

  const hero = page.locator('#home');
  await expect(hero).toHaveAttribute('data-motion', 'reduced');

  // Pointer near the centre must not push the trees under reduced motion.
  await page.mouse.move(640, 400);
  await page.waitForTimeout(250);
  const treeTransforms = await hero.evaluate((el) => ({
    left: (el.querySelector('[data-hero-tree-left]') as HTMLElement).style.transform,
    right: (el.querySelector('[data-hero-tree-right]') as HTMLElement).style.transform,
  }));
  expect(treeTransforms).toEqual({ left: '', right: '' });

  await page.mouse.click(640, 450);
  await expect(page).toHaveURL(/#intro$/);
  await expect(hero).toHaveAttribute('data-hero-flying', 'false');
  await expect(page.locator('#intro-heading')).toBeFocused();
  await expect.poll(() => page.evaluate(() => {
    const el = document.getElementById('intro');
    return el ? Math.abs(el.getBoundingClientRect().top) : 999;
  })).toBeLessThan(4);
  const intro = page.getByTestId('intro-section');
  await expect(intro).toHaveAttribute('data-intro-visible', 'true');
  const reveal = await intro.locator('.intro-reveal').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(reveal).toBe('1');
});

test('TASK-007 about stage is a frameless 3-column cutout layout with stats and CTAs', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'light');

  const about = page.locator('#about');
  await expect(about.getByRole('heading', { name: 'About Me' })).toBeVisible();
  await expect(about).toContainText("Hi, I'm Minh Phúc");
  await expect(about).toContainText(/Research\. Secure\.\s+Ship\./);
  await expect(about).toContainText('applied NLP models, secure Python backends, reproducible tools');

  const portrait = page.getByTestId('about-portrait');
  const day = portrait.locator('img[src="/images/avatar-phuc-cutout.webp"]');
  const alter = portrait.locator('img[src="/images/avatar-alter-cutout.webp"]');
  await expect(day).toBeVisible();
  await expect(day).toHaveAttribute('alt', /Minh Phúc/);
  await expect(alter).toBeAttached();
  await expect(about.locator('img[src="/images/avatar-phuc.jpg"], img[src="/images/avatar-alter.webp"]')).toHaveCount(0);
  await expect(page.getByTestId('hero-spotlight')).toHaveCount(0);
  expect(await portrait.evaluate((el) => getComputedStyle(el).maskImage)).toContain('linear-gradient');

  const left = about.getByRole('heading', { name: "Hi, I'm Minh Phúc" });
  const right = about.locator('p', { hasText: 'applied NLP models' });
  const l = await left.boundingBox();
  const c = await portrait.boundingBox();
  const r = await right.boundingBox();
  expect(l!.x + l!.width).toBeLessThanOrEqual(c!.x + 1);
  expect(c!.x + c!.width).toBeLessThanOrEqual(r!.x + 1);

  const cv = page.getByTestId('about-download-cv');
  await expect(cv).toHaveAttribute('href', '/cv.pdf');
  await expect(cv).toHaveAttribute('download', '');
  await expect(cv).toContainText('Download CV (PDF)');
  const projectsLink = page.getByTestId('about-view-projects');
  await expect(projectsLink).toHaveAttribute('href', '#projects');
  await expect(projectsLink).toContainText('View Projects');

  const highlights = about.locator('ul[aria-label="Key highlights"] li');
  await expect(highlights).toHaveText([
    'ICIIT 2027 · Under Review',
    'AuditBERT-VN · 3,203 samples',
    'CEHv13 · 11 Recon Modules',
  ]);
  await expect(about).not.toContainText('Accepted');
  await expect(about).not.toContainText('Paper ID');
});

test('TASK-007 about stacks on mobile and the Cyber-AI toggle works under reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await openPage(page, '/', 'dark');

  const about = page.locator('#about');
  const left = about.getByRole('heading', { name: "Hi, I'm Minh Phúc" });
  const cv = page.getByTestId('about-download-cv');
  const portrait = page.getByTestId('about-portrait');
  const right = about.locator('p', { hasText: 'applied NLP models' });
  const l = await left.boundingBox();
  const cvBox = await cv.boundingBox();
  const c = await portrait.boundingBox();
  const r = await right.boundingBox();
  expect(l!.y + l!.height).toBeLessThanOrEqual(cvBox!.y + 1);
  expect(cvBox!.y + cvBox!.height).toBeLessThanOrEqual(c!.y + 1);
  expect(c!.y + c!.height).toBeLessThanOrEqual(r!.y + 1);

  const toggle = page.getByTestId('cyber-scan-toggle');
  const box = await toggle.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(portrait).toHaveAttribute('data-cyber-active', 'true');
  await expect(portrait.locator('.portrait-day-layer')).toHaveCSS('opacity', '0');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(portrait).toHaveAttribute('data-cyber-active', 'false');
});

test('TASK-007 about spotlight reveals Cyber-AI cutout via hover and rebinds after swaps', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  const stage = page.getByTestId('about-portrait');
  await page.evaluate(() => document.getElementById('about')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(150);
  const box = await stage.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box!.x + box!.width * 0.5, box!.y + box!.height * 0.3);
  await expect.poll(async () => stage.getAttribute('data-pointer-active')).toBe('true');
  await expect
    .poll(async () => stage.evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue('--r'))))
    .toBeGreaterThan(20);
  const dayMask = await stage
    .locator('.portrait-day-layer')
    .evaluate((el) => getComputedStyle(el).maskImage);
  expect(dayMask).toContain('radial-gradient');

  const scanBtn = page.getByTestId('cyber-scan-toggle');
  await scanBtn.click();
  await expect(scanBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(stage).toHaveAttribute('data-cyber-active', 'true');
  await expect(stage.locator('.portrait-day-layer')).toHaveCSS('opacity', '0');

  // Verify listeners rebind after two-way ClientRouter navigation.
  await page.locator('a[href="/projects/auditbert-vn"]').first().click();
  await expect(page).toHaveURL(/\/projects\/auditbert-vn\/?$/);
  await expect(page.locator('#home')).toHaveCount(0);
  await page.getByRole('link', { name: 'Back to projects' }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator('#home')).toHaveAttribute('data-motion', 'active');

  const stageAfter = page.getByTestId('about-portrait');
  const scanAfter = page.getByTestId('cyber-scan-toggle');
  await expect(scanAfter).toHaveAttribute('aria-pressed', 'false');
  await scanAfter.click();
  await expect(scanAfter).toHaveAttribute('aria-pressed', 'true');
  await expect(stageAfter).toHaveAttribute('data-cyber-active', 'true');
  expect(errors).toEqual([]);
});

test('TASK-007 pointer spotlight stays inactive under reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openPage(page, '/', 'light');

  const stage = page.getByTestId('about-portrait');
  await page.evaluate(() => document.getElementById('about')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(150);
  const box = await stage.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box!.x + box!.width * 0.5, box!.y + box!.height * 0.3);
  await page.waitForTimeout(300);
  await expect(stage).toHaveAttribute('data-pointer-active', 'false');
  expect(await stage.evaluate((el) => el.style.getPropertyValue('--r'))).toBe('');
  await expect(page.locator('.portrait-day-layer')).toHaveCSS('mask-image', 'none');
});

test('TASK-006 3D folder cards drive showcase tabs with full ARIA, touch targets, and ICIIT 2027 rules', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openPage(page, '/', 'dark');

  const tabProjects = page.getByRole('tab', { name: 'Projects' });
  const tabResearch = page.getByRole('tab', { name: 'Research' });
  const tabJourney = page.getByRole('tab', { name: 'Journey & Stack' });

  await expect(tabProjects).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-projects')).toBeVisible();
  await expect(page.locator('#panel-research')).toBeHidden();

  // Click 01 Research 3D folder -> activates Research tab
  await page.getByTestId('folder-card-research').click();
  await expect(tabResearch).toHaveAttribute('aria-selected', 'true');
  const researchPanel = page.locator('#panel-research');
  await expect(researchPanel).toBeVisible();
  await expect(researchPanel).toContainText('Under Review · ICIIT 2027');
  await expect(researchPanel.locator('strong')).toContainText('Minh Phuc Pham');
  await expect(researchPanel).not.toContainText('Accepted');

  // Verify touch targets & no horizontal overflow in Research tab at 320px
  const researchLinkBox = await researchPanel.locator('a[href="/projects/auditbert-vn"]').boundingBox();
  expect(researchLinkBox!.width).toBeGreaterThanOrEqual(44);
  expect(researchLinkBox!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  // Click 03 Core Stacks 3D folder -> activates Journey & Stack tab
  await page.getByTestId('folder-card-journey').click();
  await expect(tabJourney).toHaveAttribute('aria-selected', 'true');
  const journeyPanel = page.locator('#panel-journey');
  await expect(journeyPanel).toBeVisible();
  await expect(journeyPanel).toContainText('Applied AI & NLP');
  await expect(journeyPanel.locator('[role="progressbar"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  // Keyboard ArrowRight wraps from last tab back to Projects tab
  await tabJourney.focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabProjects).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-projects')).toBeVisible();
});

test('Ocean #intro spans 100% width and >=100svh with bottom fade, Click-to-Dive, and 375px/1440px checks', async ({ page }) => {
  for (const viewport of [
    { width: 375, height: 812, minBubbles: 12, maxBubbles: 20, edgePx: 12 },
    { width: 1440, height: 900, minBubbles: 25, maxBubbles: 40, edgePx: 48 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
    await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto('/#intro');

    const intro = page.getByTestId('intro-section');
    await expect(intro).toBeVisible();
    const introBox = await intro.boundingBox();
    expect(introBox).not.toBeNull();
    expect(introBox!.width).toBe(viewport.width);
    expect(introBox!.height).toBeGreaterThanOrEqual(viewport.height - 1);

    // No horizontal scroll and effect layers have pointer-events: none & soft bottom fade
    const layoutCheck = await page.evaluate(() => {
      const root = document.querySelector<HTMLElement>('[data-ocean-root]')!;
      const vignette = document.querySelector<HTMLElement>('.ocean-vignette')!;
      const canvas = document.querySelector<HTMLCanvasElement>('[data-ocean-canvas]')!;
      const introWater = document.querySelector<HTMLElement>('.intro-water-canvas')!;
      const card = document.querySelector<HTMLElement>('.glass-card')!;
      const flap = document.querySelector<HTMLElement>('.folder-flap')!;
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        rootPE: getComputedStyle(root).pointerEvents,
        vignettePE: getComputedStyle(vignette).pointerEvents,
        canvasPE: getComputedStyle(canvas).pointerEvents,
        introWaterPE: getComputedStyle(introWater).pointerEvents,
        introMask: getComputedStyle(introWater).maskImage,
        cardTransition: getComputedStyle(card).transitionProperty,
        flapTransition: getComputedStyle(flap).transitionProperty,
      };
    });

    expect(layoutCheck.scrollWidth).toBeLessThanOrEqual(layoutCheck.clientWidth);
    expect(layoutCheck.rootPE).toBe('none');
    expect(layoutCheck.vignettePE).toBe('none');
    expect(layoutCheck.canvasPE).toBe('none');
    expect(layoutCheck.introWaterPE).toBe('none');
    expect(layoutCheck.introMask).toContain('linear-gradient');
    expect(layoutCheck.cardTransition).not.toContain('box-shadow');
    expect(layoutCheck.flapTransition).not.toContain('box-shadow');

    // Scroll right to #intro top (surface water)
    await page.evaluate(() => {
      const el = document.getElementById('intro')!;
      window.scrollTo({ top: el.offsetTop, behavior: 'instant' });
    });
    await page.waitForTimeout(80);

    const surfaceBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(surfaceBg).toBe('rgb(237, 247, 250)');

    // Click-to-Dive button is clickable (not blocked by canvas/vignette) and rapid spam clicks do not stack
    const diveBtn = page.getByTestId('intro-primary-cta');
    await diveBtn.click();
    await diveBtn.click({ force: true });
    await diveBtn.click({ force: true });

    const snapDuringDive = await page.evaluate(() => (window as any).__pmphucOceanDebug());
    expect(snapDuringDive.bubbleCount).toBeGreaterThanOrEqual(viewport.minBubbles);
    expect(snapDuringDive.bubbleCount).toBeLessThanOrEqual(viewport.maxBubbles);
    expect(snapDuringDive.autoScrolling).toBe(true);
    expect(snapDuringDive.rafActive).toBe(true);
    expect(snapDuringDive.dpr).toBeLessThanOrEqual(2);

    // Wait ~2.15s for smooth scroll to #about and color deepening
    await page.waitForTimeout(2150);
    const afterScroll = await page.evaluate(() => {
      const about = document.getElementById('about')!;
      return {
        aboutTop: Math.abs(about.getBoundingClientRect().top),
        bg: getComputedStyle(document.body).backgroundColor,
        debug: (window as any).__pmphucOceanDebug(),
      };
    });
    expect(afterScroll.aboutTop).toBeLessThan(20);
    expect(afterScroll.bg).not.toBe('rgb(237, 247, 250)');
    expect(afterScroll.debug.depth).toBeGreaterThan(0.7);

    // Wait for remaining bubbles & foam to dissolve and rAF loop to stop completely
    await expect
      .poll(async () => page.evaluate(() => (window as any).__pmphucOceanDebug().rafActive), {
        timeout: 2500,
      })
      .toBe(false);
    const idleSnap = await page.evaluate(() => (window as any).__pmphucOceanDebug());
    expect(idleSnap.bubbleCount).toBe(0);
    expect(idleSnap.foamCount).toBe(0);

    // Scroll back to top -> returns to surface water
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect
      .poll(async () => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .toBe('rgb(237, 247, 250)');
  }
});

test('Ocean edge foam bounds, 60-particle cap, 1s decay, keyboard dive, user-scroll cancel, and reduced-motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto('/');

  // Rapid scrolling spawns edge foam capped at <= 60 and strictly within edge bands (<= 48px desktop)
  await page.evaluate(() => {
    for (let y = 120; y <= 2600; y += 180) {
      window.scrollTo({ top: y, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
    }
  });

  const foamSnap = await page.evaluate(() => (window as any).__pmphucOceanDebug());
  expect(foamSnap.foamCount).toBeGreaterThan(0);
  expect(foamSnap.foamCount).toBeLessThanOrEqual(60);
  expect(foamSnap.foamBoundsOk).toBe(true);

  // Dissolves within ~1.1s after scroll stops and halts rAF
  await page.waitForTimeout(1150);
  const afterFoam = await page.evaluate(() => (window as any).__pmphucOceanDebug());
  expect(afterFoam.foamCount).toBe(0);
  expect(afterFoam.rafActive).toBe(false);

  // Mobile 375px edge foam stays strictly within <= 12px edges
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    for (let y = 140; y <= 1400; y += 220) {
      window.scrollTo({ top: y, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
    }
  });
  const mobileFoam = await page.evaluate(() => (window as any).__pmphucOceanDebug());
  expect(mobileFoam.foamCount).toBeGreaterThan(0);
  expect(mobileFoam.foamCount).toBeLessThanOrEqual(60);
  expect(mobileFoam.foamBoundsOk).toBe(true);
  await page.waitForTimeout(1150);
  await page.setViewportSize({ width: 1440, height: 900 });

  // Keyboard activation (Space) starts dive, and user wheel immediately stops auto-scroll
  await page.evaluate(() => {
    const intro = document.getElementById('intro')!;
    window.scrollTo({ top: intro.offsetTop, behavior: 'instant' });
  });
  await page.waitForTimeout(80);
  const diveBtn = page.getByTestId('intro-primary-cta');
  await diveBtn.focus();
  await page.keyboard.press('Space');
  await expect
    .poll(async () => page.evaluate(() => (window as any).__pmphucOceanDebug().autoScrolling))
    .toBe(true);

  await page.mouse.wheel(0, -120);
  await expect
    .poll(async () => page.evaluate(() => (window as any).__pmphucOceanDebug().autoScrolling))
    .toBe(false);

  // Reduced motion: no bubbles, no foam, no auto-scroll; gentle color change only
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => {
    const intro = document.getElementById('intro')!;
    window.scrollTo({ top: intro.offsetTop, behavior: 'instant' });
  });
  await page.waitForTimeout(80);
  const yBefore = await page.evaluate(() => window.scrollY);
  const bgBefore = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  await diveBtn.click();
  await page.waitForTimeout(250);
  const reducedCheck = await page.evaluate(() => ({
    y: window.scrollY,
    bg: getComputedStyle(document.body).backgroundColor,
    debug: (window as any).__pmphucOceanDebug(),
  }));
  expect(reducedCheck.y).toBe(yBefore);
  expect(reducedCheck.bg).not.toBe(bgBefore);
  expect(reducedCheck.debug.bubbleCount).toBe(0);
  expect(reducedCheck.debug.foamCount).toBe(0);
  expect(reducedCheck.debug.rafActive).toBe(false);
});

test('Ocean WCAG AA text contrast holds across all scroll depths in light and dark themes', async ({ page }) => {
  for (const theme of ['light', 'dark'] as const) {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'no-preference' });
    await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
    await page.goto('/');

    const maxScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight,
    );
    const introTop = await page.evaluate(() => document.getElementById('intro')!.offsetTop);

    for (const y of [introTop, Math.round((introTop + maxScroll) / 2), maxScroll]) {
      await page.evaluate((scrollPos) => {
        window.scrollTo({ top: scrollPos, behavior: 'instant' });
        window.dispatchEvent(new Event('scroll'));
      }, y);
      await page.waitForTimeout(60);

      const failures = await page.evaluate(() => {
        const parseRgba = (str: string): [number, number, number, number] => {
          const m = str.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
          if (!m) return [0, 0, 0, 0];
          return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
        };
        const blend = (
          fg: [number, number, number, number],
          bg: [number, number, number],
        ): [number, number, number] => {
          const a = fg[3];
          return [
            fg[0] * a + bg[0] * (1 - a),
            fg[1] * a + bg[1] * (1 - a),
            fg[2] * a + bg[2] * (1 - a),
          ];
        };
        const luminance = ([r, g, b]: [number, number, number]): number => {
          const chan = (v: number) => {
            const s = v / 255;
            return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
          };
          return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
        };
        const contrast = (c1: [number, number, number], c2: [number, number, number]) => {
          const l1 = luminance(c1);
          const l2 = luminance(c2);
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        };

        const bodyBg = parseRgba(getComputedStyle(document.body).backgroundColor);
        let baseBg: [number, number, number] = [bodyBg[0], bodyBg[1], bodyBg[2]];

        const resolveBg = (el: HTMLElement): [number, number, number] => {
          const chain: [number, number, number, number][] = [];
          let cur: HTMLElement | null = el;
          while (cur && cur !== document.body) {
            const rgba = parseRgba(getComputedStyle(cur).backgroundColor);
            if (rgba[3] > 0) chain.unshift(rgba);
            cur = cur.parentElement;
          }
          let acc = baseBg;
          for (const layer of chain) {
            acc = blend(layer, acc);
          }
          return acc;
        };

        const selectors = [
          '#intro-heading',
          '#intro p',
          '#about-heading',
          '#about h3',
          '#about p',
          '#explore-heading',
          '#showcase-heading',
          '#contact-heading',
          'footer p',
        ];
        const bad: { text: string; ratio: number; minRequired: number }[] = [];

        for (const sel of selectors) {
          for (const el of Array.from(document.querySelectorAll<HTMLElement>(sel))) {
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden' || el.closest('[hidden]')) {
              continue;
            }
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight || rect.height === 0) continue;

            const fgRgba = parseRgba(style.color);
            if (fgRgba[3] === 0) continue; // gradient bg-clip: text span child
            const bg = resolveBg(el);
            const fg = blend(fgRgba, bg);
            const ratio = contrast(fg, bg);
            const fontSize = parseFloat(style.fontSize);
            const weight = parseInt(style.fontWeight, 10) || 400;
            const isLarge = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
            const minRequired = isLarge ? 3.0 : 4.5;
            if (ratio < minRequired) {
              bad.push({
                text: (el.textContent || '').trim().slice(0, 40),
                ratio: Number(ratio.toFixed(2)),
                minRequired,
              });
            }
          }
        }
        return bad;
      });

      expect(failures, `theme=${theme} scrollY=${y}`).toEqual([]);
    }
  }
});
