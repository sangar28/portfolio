import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../src/app/router';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { Reveal } from '../src/components/common/Reveal';
import { MagneticButton } from '../src/components/common/MagneticButton';
import { TextMaskReveal } from '../src/components/common/TextMaskReveal';
import { TiltCard } from '../src/components/common/TiltCard';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { SectionHeader } from '../src/components/ui/SectionHeader';

function renderShell(initialPath = '/') {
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

describe('Navbar, Footer, and Reusable UI', () => {
  it('renders desktop navigation links, theme toggle, and resume button', () => {
    renderShell('/');

    const desktopNav = screen.getByRole('navigation', { name: /primary navigation/i });
    const expectedLinks = [
      ['Home', '/'],
      ['About', '/#about'],
      ['Skills', '/#skills'],
      ['Projects', '/#projects'],
      ['Experience', '/#experience'],
      ['Achievements', '/#achievements'],
      ['Certifications', '/#certifications'],
      ['Coding Profiles', '/#coding'],
      ['Contact', '/#contact'],
    ];

    for (const [label, href] of expectedLinks) {
      expect(within(desktopNav).getByRole('link', { name: label })).toHaveAttribute('href', href);
    }

    expect(screen.getByRole('button', { name: /switch to light theme/i })).toBeInTheDocument();
    expect(
      within(screen.getByRole('banner')).getByRole('button', { name: /download resume/i })
    ).toBeDisabled();
  });

  it('opens and closes mobile navigation drawer on selection and Escape', async () => {
    const user = userEvent.setup();
    renderShell('/');

    const openButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(openButton);
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    await user.click(within(mobileNav).getByRole('link', { name: 'Skills' }));
    expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();
  });

  it('renders Footer with verified social links, email, dynamic copyright, and back-to-top', async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    renderShell('/');

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('SANGARA.')).toBeInTheDocument();
    expect(
      within(footer).getByText(/building software that solves real problems\./i)
    ).toBeInTheDocument();

    const emailLink = within(footer).getByRole('link', {
      name: /sangaranarayanan\.s2023mech@sece\.ac\.in/i,
    });
    expect(emailLink).toHaveAttribute('href', 'mailto:sangaranarayanan.s2023mech@sece.ac.in');

    const socialExpectations = [
      ['GitHub', 'https://github.com/sangar28'],
      ['LinkedIn', 'https://www.linkedin.com/in/sangara-narayanan-s/'],
      ['LeetCode', 'https://leetcode.com/u/sangar___28/'],
      ['HackerRank', 'https://www.hackerrank.com/profile/sangara_narayan1'],
    ];

    for (const [label, url] of socialExpectations) {
      const link = within(footer).getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const currentYear = String(new Date().getFullYear());
    expect(within(footer).getByText(new RegExp(currentYear))).toBeInTheDocument();

    await user.click(within(footer).getByRole('button', { name: /back to top/i }));
    expect(scrollSpy).toHaveBeenCalled();
    scrollSpy.mockRestore();
  });

  it('renders Button loading/disabled states, Badge, SectionHeader, and Reveal safely', () => {
    render(
      <div>
        <SectionHeader eyebrow="Module" heading="Reusable Kit" description="Verified primitives" />
        <Badge variant="success">Verified</Badge>
        <Badge variant="violet">Spatial</Badge>
        <Button loading>Saving</Button>
        <Reveal>
          <p>Visible content</p>
        </Reveal>
        <TextMaskReveal triggerOnMount>
          <p>Masked headline</p>
        </TextMaskReveal>
        <TiltCard>
          <p>Tilted surface</p>
        </TiltCard>
        <MagneticButton>
          <span>Magnetic action</span>
        </MagneticButton>
      </div>
    );

    expect(screen.getByText('Module')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Reusable Kit' })).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Spatial')).toBeInTheDocument();

    const loadingBtn = screen.getByRole('button', { name: 'Saving' });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');

    expect(screen.getByText('Visible content')).toBeVisible();
    expect(screen.getByText('Masked headline')).toBeVisible();
    expect(screen.getByText('Tilted surface')).toBeVisible();
    expect(screen.getByText('Magnetic action')).toBeVisible();
  });
});
