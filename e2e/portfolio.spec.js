import { expect, test } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR || '';

async function captureCleanFullPage(page, filename) {
  if (!SCREENSHOT_DIR) {
    return;
  }
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  // Step through viewport heights so scroll-triggered Reveal sections settle at opacity 1
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const viewportHeight = await page.evaluate(() => window.innerHeight || 900);
  for (let y = 0; y <= totalHeight; y += Math.max(300, Math.floor(viewportHeight * 0.7))) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, filename), fullPage: true });
}

async function setTheme(page, targetTheme) {
  const current = await page.locator('html').getAttribute('data-theme');
  if (current !== targetTheme) {
    await page.getByRole('button', { name: new RegExp(`switch to ${targetTheme} theme`, 'i') }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', targetTheme);
  }
}

function attachRuntimeGuards(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('response', (res) => {
    const url = res.url();
    if (url.startsWith('http://127.0.0.1:4173') && res.status() >= 400) {
      failedRequests.push(`${res.status()} ${url}`);
    }
  });

  return { consoleErrors, pageErrors, failedRequests };
}

test.describe('SANGARA. End-to-End Browser Verification', () => {
  test('verifies homepage, Core Web Vitals, initial load transfer, themes, and desktop nav', async ({
    page,
  }) => {
    const guards = attachRuntimeGuards(page);

    await page.addInitScript(() => {
      window.__cwv = { lcp: 0, cls: 0, maxEventDuration: 0 };
      try {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length > 0) {
            window.__cwv.lcp = entries[entries.length - 1].startTime;
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });

        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              window.__cwv.cls += entry.value;
            }
          }
        }).observe({ type: 'layout-shift', buffered: true });

        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.duration > window.__cwv.maxEventDuration) {
              window.__cwv.maxEventDuration = entry.duration;
            }
          }
        }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
      } catch {
        // Ignore unsupported observer types
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('heading', { level: 1, name: /building ideas into real-world software\./i })
    ).toBeVisible();
    await expect(page).toHaveTitle('Sangara Narayanan S | Java Full Stack Developer');

    // Measure initial JS/CSS resource footprint on /
    const initialMetrics = await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource');
      const localJs = resources
        .filter((r) => r.name.includes('/assets/') && r.name.endsWith('.js'))
        .map((r) => ({
          file: r.name.split('/').pop(),
          transferSize: r.transferSize,
          decodedBodySize: r.decodedBodySize,
        }));
      const localCss = resources
        .filter((r) => r.name.includes('/assets/') && r.name.endsWith('.css'))
        .map((r) => ({
          file: r.name.split('/').pop(),
          transferSize: r.transferSize,
          decodedBodySize: r.decodedBodySize,
        }));
      return { localJs, localCss };
    });

    // Ensure lazy routes are NOT loaded on initial homepage load
    const loadedFiles = initialMetrics.localJs.map((r) => r.file).join(',');
    expect(loadedFiles).not.toContain('ProjectsPage');
    expect(loadedFiles).not.toContain('ProjectDetailsPage');

    // Verify theme detection, switching, persistence, and capture dark + light homepage shots
    const initialTheme = await page.locator('html').getAttribute('data-theme');
    expect(['dark', 'light']).toContain(initialTheme);

    await setTheme(page, 'dark');
    await captureCleanFullPage(page, 'homepage-dark.png');

    await setTheme(page, 'light');
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await captureCleanFullPage(page, 'homepage-light.png');

    // Keyboard & desktop navigation test
    const nav = page.getByRole('navigation', { name: /primary navigation/i });
    for (const label of ['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']) {
      await expect(nav.getByRole('link', { name: label })).toBeVisible();
    }
    await nav.getByRole('link', { name: 'Experience' }).click();
    await expect(page.locator('#experience')).toBeInViewport();

    await page.waitForTimeout(250);
    const cwv = await page.evaluate(() => window.__cwv);
    console.log('MEASURED_HOME_METRICS:', JSON.stringify({ initialMetrics, cwv }));

    expect(cwv.lcp).toBeLessThan(2500);
    expect(cwv.cls).toBeLessThanOrEqual(0.1);
    expect(cwv.maxEventDuration).toBeLessThan(200);

    expect(guards.consoleErrors).toEqual([]);
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedRequests).toEqual([]);
  });

  test('verifies project archive, all 4 case studies in dark & light themes, 404, and SEO', async ({
    page,
  }) => {
    const guards = attachRuntimeGuards(page);

    await page.goto('/projects', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle('Projects | Sangara Narayanan S');
    await expect(
      page.getByRole('heading', { level: 1, name: /projects & case studies/i })
    ).toBeVisible();
    await expect(page.getByText('4 Verified Projects')).toBeVisible();

    await setTheme(page, 'dark');
    await captureCleanFullPage(page, 'projects-archive-dark.png');
    await setTheme(page, 'light');
    await captureCleanFullPage(page, 'projects-archive-light.png');

    // Category filter check
    const filterGroup = page.getByRole('group', { name: /filter projects by category/i });
    await filterGroup.getByRole('button', { name: 'Team project' }).click();
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(1);
    await filterGroup.getByRole('button', { name: 'All' }).click();
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(4);

    // IPL 2026 in dark and light themes
    await page.goto('/projects/ipl-2026', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/ipl 2026/i);
    await expect(page.getByRole('heading', { name: /system architecture/i })).toBeVisible();
    await setTheme(page, 'dark');
    await captureCleanFullPage(page, 'project-ipl-2026-dark.png');
    await setTheme(page, 'light');
    await captureCleanFullPage(page, 'project-ipl-2026-light.png');

    // QuickBite (no live URL)
    await page.getByRole('link', { name: /next project/i }).click();
    await expect(page.getByRole('heading', { level: 1, name: /quickbite/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /open live site/i })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'rel',
      'noopener noreferrer'
    );

    // Flixx
    await page.getByRole('link', { name: /next project/i }).click();
    await expect(page.getByRole('heading', { level: 1, name: /flixx/i })).toBeVisible();

    // EchoPolish (omits unverified sections)
    await page.getByRole('link', { name: /next project/i }).click();
    await expect(page.getByRole('heading', { level: 1, name: /echopolish/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /verified technologies/i })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: /system architecture/i })).toHaveCount(0);

    // Browser back/forward
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1, name: /flixx/i })).toBeVisible();
    await page.goForward();
    await expect(page.getByRole('heading', { level: 1, name: /echopolish/i })).toBeVisible();

    // Unknown slug and unknown route
    await page.goto('/projects/unknown-slug');
    await expect(page.getByRole('heading', { level: 1, name: /project not found/i })).toBeVisible();

    await page.goto('/does-not-exist');
    await expect(page.getByRole('heading', { level: 1, name: /route not found/i })).toBeVisible();

    // Zero broken images
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0
      ).length
    );
    expect(brokenImages).toBe(0);

    expect(guards.consoleErrors).toEqual([]);
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedRequests).toEqual([]);
  });

  test('verifies responsive layouts across 360px-1440px and keyboard/mobile navigation', async ({
    page,
  }) => {
    const guards = attachRuntimeGuards(page);
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1280, height: 800 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 780 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);

      for (const route of ['/', '/projects', '/projects/ipl-2026']) {
        await page.goto(route);
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(hasOverflow, `Overflow detected on ${route} at ${vp.width}px`).toBe(false);
      }

      if (vp.width === 390) {
        await page.goto('/projects');
        const menuBtn = page.getByRole('button', { name: /open navigation menu/i });
        await menuBtn.click();
        const mobileNav = page.getByRole('navigation', { name: /mobile navigation/i });
        await expect(mobileNav).toBeVisible();

        // Escape closes menu and restores focus to trigger button
        await page.keyboard.press('Escape');
        await expect(mobileNav).toBeHidden();
        await expect(menuBtn).toBeFocused();

        await menuBtn.click();
        await mobileNav.getByRole('link', { name: 'About' }).click();
        await expect(mobileNav).toBeHidden();
        await expect(page).toHaveURL(/\/#about$/);
      }
    }

    expect(guards.consoleErrors).toEqual([]);
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedRequests).toEqual([]);
  });
});
