import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { routes } from '../src/app/router';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { profile } from '../src/data/profile';
import { skillCategories } from '../src/data/skills';

function renderHomePage(defaultTheme = 'dark') {
  const memoryRouter = createMemoryRouter(routes, {
    initialEntries: ['/'],
  });

  return render(
    <ThemeProvider defaultTheme={defaultTheme}>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={memoryRouter} />
      </MotionConfig>
    </ThemeProvider>
  );
}

describe('Homepage Milestone 3 sections', () => {
  it('renders signature Hero copy, CTAs, and workspace visual', () => {
    renderHomePage();

    const hero = document.getElementById('hero');
    expect(hero).toBeInTheDocument();

    expect(within(hero).getByText("HELLO, I'M")).toBeInTheDocument();
    expect(
      within(hero).getByRole('heading', {
        level: 1,
        name: /sangara\s+narayanan s/i,
      })
    ).toBeInTheDocument();
    expect(within(hero).getAllByText(profile.title).length).toBeGreaterThanOrEqual(1);
    expect(within(hero).getByText(profile.introduction[0])).toBeInTheDocument();

    expect(within(hero).getByRole('link', { name: /view projects/i })).toHaveAttribute(
      'href',
      '/#projects'
    );
    expect(within(hero).getByRole('link', { name: /contact me/i })).toHaveAttribute(
      'href',
      '/#contact'
    );
    expect(within(hero).getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`
    );
    expect(within(hero).getByRole('button', { name: /download resume/i })).toBeDisabled();
    expect(within(hero).getByText(/illustrative profile/i)).toBeInTheDocument();

    expect(
      within(hero).getByLabelText(/distributed system core visual/i)
    ).toBeInTheDocument();
  });

  it('renders About section with verified introduction, philosophy, and coding profiles', () => {
    renderHomePage();

    const about = document.getElementById('about');
    expect(about).toBeInTheDocument();

    expect(within(about).getByText(profile.introduction[1])).toBeInTheDocument();
    expect(within(about).getByText(profile.introduction[2])).toBeInTheDocument();
    expect(
      within(about).getByText(/build with purpose\. design for clarity\. engineer for reliability\./i)
    ).toBeInTheDocument();

    expect(within(about).getByRole('link', { name: /leetcode/i })).toHaveAttribute(
      'href',
      'https://leetcode.com/u/sangar___28/'
    );
    expect(within(about).getByRole('link', { name: /hackerrank/i })).toHaveAttribute(
      'href',
      'https://www.hackerrank.com/profile/sangara_narayan1'
    );
  });

  it('renders all 6 skill categories interactively without progress bars or percentage ratings', async () => {
    const user = userEvent.setup();
    renderHomePage();

    const skills = document.getElementById('skills');
    expect(skills).toBeInTheDocument();

    for (const category of skillCategories) {
      expect(within(skills).getByRole('heading', { name: category.label })).toBeInTheDocument();
    }

    expect(within(skills).getByText('Spring Boot')).toBeInTheDocument();
    expect(within(skills).getByText('PostgreSQL')).toBeInTheDocument();
    expect(within(skills).queryByRole('progressbar')).not.toBeInTheDocument();
    expect(within(skills).queryByText(/%/)).not.toBeInTheDocument();

    const categoryGroup = within(skills).getByRole('group', { name: /select skill category/i });
    const backendPill = within(categoryGroup).getByRole('button', { name: 'Backend' });
    expect(backendPill).toHaveAttribute('aria-pressed', 'false');
    await user.click(backendPill);
    expect(backendPill).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders 3 featured projects, handles missing QuickBite live URL, and links to project details', () => {
    renderHomePage();

    const projectsSection = document.getElementById('projects');
    expect(projectsSection).toBeInTheDocument();

    expect(
      within(projectsSection).getByRole('link', { name: /view all projects/i })
    ).toHaveAttribute('href', '/projects');

    const iplHeading = within(projectsSection).getByRole('heading', {
      name: /ipl 2026 — innovative product league management platform/i,
    });
    const quickBiteHeading = within(projectsSection).getByRole('heading', {
      name: /quickbite — smart canteen management system/i,
    });
    const flixxHeading = within(projectsSection).getByRole('heading', {
      name: /flixx — movie discovery web application/i,
    });

    const iplCard = iplHeading.closest('article');
    const quickBiteCard = quickBiteHeading.closest('article');
    const flixxCard = flixxHeading.closest('article');

    expect(within(iplCard).getByRole('link', { name: /repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/ipl-2026'
    );
    expect(within(iplCard).getByRole('link', { name: /live demo/i })).toHaveAttribute(
      'href',
      'https://ipl-2026-xi.vercel.app/'
    );
    expect(within(iplCard).getByRole('link', { name: /project details/i })).toHaveAttribute(
      'href',
      '/projects/ipl-2026'
    );

    expect(within(quickBiteCard).getByRole('link', { name: /repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/Quick_Bite'
    );
    expect(within(quickBiteCard).queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
    expect(within(quickBiteCard).getByRole('link', { name: /project details/i })).toHaveAttribute(
      'href',
      '/projects/quickbite'
    );

    expect(within(flixxCard).getByRole('link', { name: /repository/i })).toHaveAttribute(
      'href',
      'https://github.com/sangar28/Flixx-app'
    );
    expect(within(flixxCard).getByRole('link', { name: /live demo/i })).toHaveAttribute(
      'href',
      'https://flixx-app-xi.vercel.app/'
    );
    expect(within(flixxCard).getByRole('link', { name: /project details/i })).toHaveAttribute(
      'href',
      '/projects/flixx'
    );

    expect(within(iplCard).getByText(/event-management workspace/i)).toBeInTheDocument();
    expect(within(quickBiteCard).getByText(/canteen ordering interface/i)).toBeInTheDocument();
    expect(within(flixxCard).getByText(/media discovery interface/i)).toBeInTheDocument();

    expect(
      within(projectsSection).queryByRole('heading', { name: /echopolish/i })
    ).not.toBeInTheDocument();
  });

  it('supports switching between dark and light themes on the homepage and has matching nav anchors', async () => {
    const user = userEvent.setup();
    renderHomePage('dark');

    expect(document.documentElement.dataset.theme).toBe('dark');
    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement.dataset.theme).toBe('light');

    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
    expect(within(nav).getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/#skills');
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/#projects'
    );
  });
});
