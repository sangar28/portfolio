import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'framer-motion';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../src/app/router';
import { ThemeProvider } from '../src/components/common/ThemeProvider';
import { certificates } from '../src/data/certificates';
import { profile } from '../src/data/profile';
import { CertificationsSection } from '../src/sections/Certifications/CertificationsSection';
import { EducationSection } from '../src/sections/Education/EducationSection';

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

describe('Homepage Milestone 4 sections', () => {
  it('renders Experience timeline with verified records and no invented internship months', () => {
    renderHomePage();

    const experience = document.getElementById('experience');
    expect(experience).toBeInTheDocument();

    expect(within(experience).getByText('RAMPEX')).toBeInTheDocument();
    expect(within(experience).getByRole('heading', { name: /java full stack intern/i })).toBeInTheDocument();
    expect(within(experience).getByText('2026')).toBeInTheDocument();

    expect(within(experience).getByText('RV Tech')).toBeInTheDocument();
    expect(within(experience).getByRole('heading', { name: /mern stack intern/i })).toBeInTheDocument();
    expect(within(experience).getByText('2025')).toBeInTheDocument();

    expect(within(experience).getAllByText('1 month')).toHaveLength(2);
    expect(within(experience).getAllByText('Offline')).toHaveLength(2);
    expect(within(experience).getAllByText('Team project')).toHaveLength(2);

    // Ensure no fabricated month ranges appear
    expect(within(experience).queryByText(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i)).not.toBeInTheDocument();
  });

  it('renders Achievements with EchoPolish description and NPTEL Design Thinking standing', () => {
    renderHomePage();

    const achievements = document.getElementById('achievements');
    expect(achievements).toBeInTheDocument();

    expect(
      within(achievements).getByRole('heading', { name: /freshathon 2024 — project expo winner/i })
    ).toBeInTheDocument();
    expect(
      within(achievements).getByText(/speech-to-text conversion, real-time grammar corrections/i)
    ).toBeInTheDocument();
    expect(within(achievements).getByText(/download corrected output as pdf/i)).toBeInTheDocument();
    expect(within(achievements).getByRole('link', { name: /project overview/i })).toHaveAttribute(
      'href',
      '/projects/echopolish'
    );

    expect(
      within(achievements).getByRole('heading', { name: /design thinking – a primer/i })
    ).toBeInTheDocument();
    expect(within(achievements).getByText('82%')).toBeInTheDocument();
    expect(within(achievements).getByText('Elite + Silver')).toBeInTheDocument();
  });

  it('renders all 6 certificates with graceful placeholders when assets are missing', () => {
    renderHomePage();

    const certifications = document.getElementById('certifications');
    expect(certifications).toBeInTheDocument();

    for (const cert of certificates) {
      expect(within(certifications).getByRole('heading', { name: cert.title })).toBeInTheDocument();
    }

    expect(within(certifications).getAllByText('Pending Upload')).toHaveLength(6);
    expect(within(certifications).queryByRole('img')).not.toBeInTheDocument();
    expect(within(certifications).queryByRole('link', { name: /view certificate/i })).not.toBeInTheDocument();
  });

  it('renders certificate previews and actions when assetAvailable is true', () => {
    const availableCerts = [
      {
        ...certificates[0],
        assetAvailable: true,
      },
      {
        ...certificates[3],
        assetAvailable: true,
      },
    ];

    render(
      <MotionConfig reducedMotion="user">
        <CertificationsSection items={availableCerts} />
      </MotionConfig>
    );

    expect(screen.getByRole('img', { name: /mastering data structures/i })).toHaveAttribute(
      'src',
      certificates[3].assetPath
    );
    expect(screen.getAllByRole('link', { name: /view certificate/i })).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: /download/i })).toHaveLength(2);
  });

  it('renders Education conditionally based on verified records', () => {
    const { container, rerender } = render(
      <MotionConfig reducedMotion="user">
        <EducationSection items={[]} />
      </MotionConfig>
    );
    expect(container).toBeEmptyDOMElement();

    rerender(
      <MotionConfig reducedMotion="user">
        <EducationSection
          items={[
            {
              id: 'edu-1',
              institution: 'Verified Institute of Engineering',
              degree: 'B.E. Mechanical Engineering',
              department: 'Department of Mechanical Engineering',
              period: null,
              highlights: [],
            },
          ]}
        />
      </MotionConfig>
    );

    expect(screen.getByText('Verified Institute of Engineering')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /b\.e\. mechanical engineering/i })).toBeInTheDocument();
    expect(screen.getByText('Department of Mechanical Engineering')).toBeInTheDocument();
  });

  it('renders Contact section with mailto CTA, copy-email action, and verified external links', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    renderHomePage();

    const contact = document.getElementById('contact');
    expect(contact).toBeInTheDocument();

    expect(within(contact).getByRole('link', { name: /email sangara/i })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`
    );

    await user.click(within(contact).getByRole('button', { name: /copy email/i }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(within(contact).getByText(/copied to clipboard/i)).toBeInTheDocument();

    for (const social of profile.socialLinks) {
      const link = within(contact).getByRole('link', { name: new RegExp(social.label, 'i') });
      expect(link).toHaveAttribute('href', social.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('renders Coding Profiles with verified LeetCode and HackerRank links and highlights', () => {
    renderHomePage();

    const coding = document.getElementById('coding');
    expect(coding).toBeInTheDocument();

    expect(within(coding).getByRole('heading', { name: /leetcode/i })).toBeInTheDocument();
    expect(within(coding).getByRole('heading', { name: /hackerrank/i })).toBeInTheDocument();
    expect(within(coding).getByText('5 stars in C')).toBeInTheDocument();
    expect(within(coding).getByText('3 stars in Python')).toBeInTheDocument();

    const visitLinks = within(coding).getAllByRole('link', { name: /visit profile/i });
    expect(visitLinks).toHaveLength(2);
    expect(visitLinks[0]).toHaveAttribute('href', 'https://leetcode.com/u/sangar___28/');
    expect(visitLinks[0]).toHaveAttribute('rel', 'noopener noreferrer');
    expect(visitLinks[1]).toHaveAttribute('href', 'https://www.hackerrank.com/profile/sangara_narayan1');
    expect(visitLinks[1]).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('resolves all navbar section anchors on the homepage and supports theme toggling', async () => {
    const user = userEvent.setup();
    renderHomePage('dark');

    for (const sectionId of [
      'about',
      'skills',
      'projects',
      'experience',
      'achievements',
      'certifications',
      'coding',
      'contact',
    ]) {
      expect(document.getElementById(sectionId)).toBeInTheDocument();
    }

    expect(document.getElementById('education')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
