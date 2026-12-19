import { TextMaskReveal } from '../common/TextMaskReveal';
import { cn } from '../../utils/cn';

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = 'left',
  as: HeadingTag = 'h2',
  headingId,
  className,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'space-y-3.5',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl text-left',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2 rounded-full border border-border bg-surface/85 px-3 py-1',
            isCentered && 'justify-center'
          )}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          <p className="tech-label text-accent-text">{eyebrow}</p>
        </div>
      )}

      <TextMaskReveal>
        <HeadingTag
          id={headingId}
          className="font-heading text-3xl font-bold tracking-[-0.025em] leading-[1.1] text-text sm:text-4xl lg:text-[2.6rem]"
        >
          <span className="gradient-text-brand">{heading}</span>
        </HeadingTag>
      </TextMaskReveal>

      <div
        aria-hidden="true"
        className={cn(
          'h-1 w-14 rounded-full gradient-brand',
          isCentered && 'mx-auto'
        )}
      />

      {description && (
        <p
          className={cn(
            'max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base',
            isCentered && 'mx-auto'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
