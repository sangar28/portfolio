import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../src/app/router';
import { LazyRoute } from '../src/components/common/LazyRouteBoundary';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { projects } from '../src/data/projects';
import { ProjectGallery } from '../src/sections/ProjectDetails/ProjectGallery';

function renderAtRoute(initialPath, defaultTheme = 'dark') {
  const memoryRouter = createMemoryRouter(routes, {
    initialEntries: [initialPath],
  });

  return render(
    <ThemeProvider defaultTheme={defaultTheme}>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={memoryRouter} />
      </MotionConfig>
    </ThemeProvider>
  );
}

describe('Milestone 5: Project Archive & Case Studies', () => {
  it('renders project archive in verified order with filtering', async () => {
    const user = userEvent.setup();
    renderAtRoute('/projects');

    await screen.findByRole('heading', { level: 1, name: /projects & case studies/i });

    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual(projects.map((p) => p.title));

    const filterGroup = screen.getByRole('group', { name: /filter projects by category/i });
    await user.click(within(filterGroup).getByRole('button', { name: 'Team project' }));

    const filteredHeadings = screen.getAllByRole('heading', { level: 2 });
    expect(filteredHeadings).toHaveLength(1);
    expect(filteredHeadings[0].textContent).toMatch(/quickbite/i);

    await user.click(within(filterGroup).getByRole('button', { name: 'All' }));
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
  });

  it('renders IPL 2026 case study with architecture, repo, live link, and Next navigation', async () => {
    renderAtRoute('/projects/ipl-2026');

    await screen.findByRole('heading', {
      level: 1,
      name: /ipl 2026 — innovative product league management platform/i,
    });

    expect(screen.getByRole('heading', { name: /system architecture/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open live site/i })).toHaveAttribute(
      'href',
      'https://ipl-2026-xi.vercel.app/'
    );
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/ipl-2026'
    );
    expect(screen.getByRole('link', { name: /next project/i })).toHaveAttribute(
      'href',
      '/projects/quickbite'
    );
    expect(screen.queryByRole('link', { name: /previous project/i })).not.toBeInTheDocument();
  });

  it('renders QuickBite case study without a live demo link and shows team vs individual ownership', async () => {
    renderAtRoute('/projects/quickbite');

    await screen.findByRole('heading', {
      level: 1,
      name: /quickbite — smart canteen management system/i,
    });

    expect(screen.queryByRole('link', { name: /open live site/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/Quick_Bite'
    );
    expect(screen.getByText(/implemented the order module/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /previous project/i })).toHaveAttribute(
      'href',
      '/projects/ipl-2026'
    );
    expect(screen.getByRole('link', { name: /next project/i })).toHaveAttribute(
      'href',
      '/projects/flixx'
    );
  });

  it('renders Flixx case study with TMDB discovery details and links', async () => {
    renderAtRoute('/projects/flixx');

    await screen.findByRole('heading', {
      level: 1,
      name: /flixx — movie discovery web application/i,
    });

    expect(screen.getByRole('link', { name: /open live site/i })).toHaveAttribute(
      'href',
      'https://flixx-app-xi.vercel.app/'
    );
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/Flixx-app'
    );
    const stackList = screen.getByRole('list', { name: /project technology stack/i });
    expect(within(stackList).getByText('TMDB API')).toBeInTheDocument();
  });

  it('renders EchoPolish without fabricated stack, architecture, contributions, or URLs', async () => {
    renderAtRoute('/projects/echopolish');

    await screen.findByRole('heading', {
      level: 1,
      name: /echopolish — speech recognition ai for language learning/i,
    });

    expect(screen.getByText(/winner of freshathon 2024/i)).toBeInTheDocument();
    expect(screen.getByText(/download corrected output as pdf/i)).toBeInTheDocument();

    expect(screen.queryByRole('heading', { name: /verified technologies/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /system architecture/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /implementation overview/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /individual contributions/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /challenges & learnings/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /open live site/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view repository/i })).not.toBeInTheDocument();
  });

  it('handles unknown project slugs gracefully', async () => {
    renderAtRoute('/projects/non-existent-project');

    await screen.findByRole('heading', { level: 1, name: /project not found/i });
    expect(screen.getByText('non-existent-project')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /browse all projects/i })).toHaveAttribute(
      'href',
      '/projects'
    );
  });

  it('navigates between projects using previous/next links and supports theme switching', async () => {
    const user = userEvent.setup();
    renderAtRoute('/projects/ipl-2026', 'light');

    expect(document.documentElement.dataset.theme).toBe('light');
    await screen.findByRole('heading', { level: 1, name: /ipl 2026/i });

    await user.click(screen.getByRole('link', { name: /next project/i }));
    await screen.findByRole('heading', { level: 1, name: /quickbite/i });

    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('distinguishes missing screenshot placeholders from supplied screenshots with lightbox support', async () => {
    const user = userEvent.setup();
    const projectWithShots = {
      ...projects[0],
      screenshots: [
        {
          src: '/assets/projects/ipl-2026/dashboard.png',
          alt: 'IPL 2026 Dashboard view',
          caption: 'Evaluation Dashboard',
        },
      ],
    };

    const { rerender } = render(
      <MotionConfig reducedMotion="user">
        <ProjectGallery project={projects[0]} index={0} />
      </MotionConfig>
    );

    expect(screen.getByText(/interface concept preview/i)).toBeInTheDocument();
    expect(screen.getByText('Concept Only')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    rerender(
      <MotionConfig reducedMotion="user">
        <ProjectGallery project={projectWithShots} index={0} />
      </MotionConfig>
    );

    const img = screen.getByRole('img', { name: 'IPL 2026 Dashboard view' });
    expect(img).toHaveAttribute('loading', 'lazy');

    await user.click(screen.getByRole('button', { name: /enlarge evaluation dashboard/i }));
    expect(screen.getByRole('dialog', { name: 'Evaluation Dashboard' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('recovers cleanly via LazyRoute error boundary if a route fails to load', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    function BrokenLazyComponent() {
      throw new Error('ChunkLoadError');
    }

    render(
      <LazyRoute>
        <BrokenLazyComponent />
      </LazyRoute>
    );

    expect(screen.getByRole('heading', { name: /unable to load this view/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return home/i })).toHaveAttribute('href', '/');

    consoleSpy.mockRestore();
  });
});
