import fs from 'node:fs';
import path from 'node:path';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../src/app/router';
import { Reveal } from '../src/components/common/Reveal';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { projects } from '../src/data/projects';
import { ContactSection } from '../src/sections/Contact/ContactSection';
import { ProjectGallery } from '../src/sections/ProjectDetails/ProjectGallery';
import { buildProjectJsonLd, SEO_DEFAULTS } from '../src/utils/seo';

function renderAtRoute(initialPath, reducedMotion = 'user') {
  const memoryRouter = createMemoryRouter(routes, {
    initialEntries: [initialPath],
  });

  return render(
    <ThemeProvider defaultTheme="dark">
      <MotionConfig reducedMotion={reducedMotion}>
        <RouterProvider router={memoryRouter} />
      </MotionConfig>
    </ThemeProvider>
  );
}

describe('Milestone 6: SEO, Accessibility, Reduced Motion & Reliability', () => {
  it('updates page-specific title, meta description, canonical link, and JSON-LD per route', async () => {
    const homeView = renderAtRoute('/');

    await waitFor(() => {
      expect(document.title).toBe(SEO_DEFAULTS.title);
    });
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://example.com/'
    );
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'index, follow'
    );
    homeView.unmount();

    const detailView = renderAtRoute('/projects/ipl-2026');
    await screen.findByRole('heading', { level: 1, name: /ipl 2026/i });

    await waitFor(() => {
      expect(document.title).toMatch(/ipl 2026 — innovative product league management platform/i);
    });
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://example.com/projects/ipl-2026'
    );
    const routeJsonLd = document.getElementById('route-jsonld');
    expect(routeJsonLd).toBeInTheDocument();
    expect(JSON.parse(routeJsonLd.textContent)['@type']).toBe('SoftwareApplication');
    detailView.unmount();

    const notFoundView = renderAtRoute('/does-not-exist');
    await screen.findByRole('heading', { level: 1, name: /route not found/i });
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow'
      );
    });
    expect(document.getElementById('route-jsonld')).not.toBeInTheDocument();
    notFoundView.unmount();
  });

  it('builds verified project JSON-LD without fabricating EchoPolish tech stack', () => {
    const echo = projects.find((p) => p.slug === 'echopolish');
    const schema = buildProjectJsonLd(echo);

    expect(schema['@type']).toBe('CreativeWork');
    expect(schema.award).toMatch(/freshathon 2024/i);
    expect(schema.keywords).toBeUndefined();
  });

  it('keeps public/sitemap.xml consistent with public application routes', () => {
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');

    expect(sitemapContent).toContain('https://example.com/</loc>');
    expect(sitemapContent).toContain('https://example.com/projects</loc>');
    for (const project of projects) {
      expect(sitemapContent).toContain(`https://example.com/projects/${project.slug}</loc>`);
    }
  });

  it('restores focus to mobile menu toggle when closing with Escape', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(menuButton);
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(menuButton);
  });

  it('manages lightbox dialog focus and restores focus to trigger button on close', async () => {
    const user = userEvent.setup();
    const projectWithShots = {
      ...projects[0],
      screenshots: [
        {
          src: '/assets/projects/ipl-2026/overview.png',
          alt: 'IPL 2026 overview screen',
          caption: 'Overview Screen',
        },
      ],
    };

    render(
      <MotionConfig reducedMotion="user">
        <ProjectGallery project={projectWithShots} index={0} />
      </MotionConfig>
    );

    const enlargeButton = screen.getByRole('button', { name: /enlarge overview screen/i });
    await user.click(enlargeButton);

    const closeButton = screen.getByRole('button', { name: /close screenshot preview/i });
    expect(document.activeElement).toBe(closeButton);

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => {
      expect(document.activeElement).toBe(enlargeButton);
    });
  });

  it('reports explicit clipboard failure feedback in ContactSection', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Permission denied')),
      },
    });

    render(
      <MotionConfig reducedMotion="user">
        <ContactSection />
      </MotionConfig>
    );

    await user.click(screen.getByRole('button', { name: /copy email/i }));
    expect(screen.getByText(/clipboard unavailable/i)).toBeInTheDocument();
  });

  it('renders Reveal content statically when reduced motion is always enabled', () => {
    render(
      <MotionConfig reducedMotion="always">
        <Reveal triggerOnMount>
          <p>Reduced motion visible content</p>
        </Reveal>
      </MotionConfig>
    );

    expect(screen.getByText('Reduced motion visible content')).toBeVisible();
  });
});
