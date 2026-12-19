import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { routes } from '../src/app/router';
import { ThemeProvider } from '../src/components/common/ThemeProvider';

function renderAtRoute(initialPath) {
  const memoryRouter = createMemoryRouter(routes, {
    initialEntries: [initialPath],
  });

  return render(
    <ThemeProvider defaultTheme="dark">
      <MotionConfig reducedMotion="user">
        <RouterProvider router={memoryRouter} />
      </MotionConfig>
    </ThemeProvider>
  );
}

describe('Application routing', () => {
  it('renders HomePage at /', () => {
    renderAtRoute('/');

    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /building ideas into real-world software\./i,
      })
    ).toBeInTheDocument();
    expect(within(main).getByText(/hello, i'm sangara/i)).toBeInTheDocument();
  });

  it('renders ProjectsPage at /projects', async () => {
    renderAtRoute('/projects');

    expect(
      await screen.findByRole('heading', { level: 1, name: /projects & case studies/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/4 verified projects/i)).toBeInTheDocument();
  });

  it('renders ProjectDetailsPage at /projects/:slug for verified project', async () => {
    renderAtRoute('/projects/ipl-2026');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /ipl 2026 — innovative product league management platform/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/system architecture/i)).toBeInTheDocument();
  });

  it('renders NotFoundPage for unknown routes', async () => {
    renderAtRoute('/does-not-exist');

    expect(
      await screen.findByRole('heading', { level: 1, name: /route not found/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return to home/i })).toHaveAttribute('href', '/');
  });

  it('navigates between Home, Projects route, and Home section link', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    await user.click(screen.getByRole('link', { name: /view all projects/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /projects & case studies/i })
    ).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    await user.click(within(nav).getByRole('link', { name: /^about$/i }));

    const main = screen.getByRole('main');
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /building ideas into real-world software\./i,
      })
    ).toBeInTheDocument();
  });
});
