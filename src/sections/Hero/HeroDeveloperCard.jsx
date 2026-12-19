import { certificates } from '../../data/certificates';
import { experiences } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';

/**
 * Illustrative engineering profile code panel paired with verified portfolio counts.
 * Explicitly presented as configuration data rather than a running backend service.
 */
export function HeroDeveloperCard() {
  const verifiedStats = [
    { label: 'Projects', value: String(projects.length) },
    { label: 'Internships', value: String(experiences.length) },
    { label: 'Credentials', value: String(certificates.length) },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface/92 p-5 shadow-[var(--shadow-lg)] backdrop-blur-md dark:bg-surface/85 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-90"
      />

      {/* Window header */}
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          <span className="ml-2 font-mono text-xs text-text-secondary">
            ~/sangara/Profile.java
          </span>
        </div>

        <span className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-0.5 font-mono text-[10px] text-accent-text">
          Illustrative Profile
        </span>
      </div>

      {/* Verified code representation */}
      <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-text-secondary sm:text-[13px]">
        <code>
          <span className="text-secondary-text">public record</span>{' '}
          <span className="text-accent-text">EngineerProfile</span>() &#123;{'\n'}
          {'  '}
          <span className="text-primary">String</span> name ={' '}
          <span className="text-text">&quot;{profile.ownerName}&quot;</span>;{'\n'}
          {'  '}
          <span className="text-primary">String</span> role ={' '}
          <span className="text-text">&quot;{profile.title}&quot;</span>;{'\n'}
          {'  '}
          <span className="text-primary">List&lt;String&gt;</span> focus ={' '}
          <span className="text-text">List.of(</span>
          {'\n'}
          {'    '}
          <span className="text-accent-text">&quot;{profile.interests[0]}&quot;</span>,{'\n'}
          {'    '}
          <span className="text-accent-text">&quot;{profile.interests[1]}&quot;</span>
          {'\n'}
          {'  '}
          <span className="text-text">);</span>
          {'\n'}
          {'  '}
          <span className="text-primary">List&lt;String&gt;</span> coreStack ={' '}
          <span className="text-text">List.of(</span>
          {'\n'}
          {'    '}
          <span className="text-secondary-text">&quot;Java&quot;</span>,{' '}
          <span className="text-secondary-text">&quot;Spring Boot&quot;</span>,{'\n'}
          {'    '}
          <span className="text-secondary-text">&quot;React&quot;</span>,{' '}
          <span className="text-secondary-text">&quot;PostgreSQL&quot;</span>
          {'\n'}
          {'  '}
          <span className="text-text">);</span>
          {'\n'}
          &#125;
        </code>
      </pre>

      {/* Verified metrics snapshot derived directly from centralized data */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-border pt-4">
        {verifiedStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface-elevated/60 px-3 py-2.5 text-center"
          >
            <p className="font-heading text-xl font-bold gradient-text-brand sm:text-2xl">
              {stat.value}
            </p>
            <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
