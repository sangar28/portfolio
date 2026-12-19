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
        'space-y-3',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow && (
        <p className="tech-label text-primary">{eyebrow}</p>
      )}
      <HeadingTag
        id={headingId}
        className="font-heading text-2xl font-bold tracking-tight text-text sm:text-3xl"
      >
        {heading}
      </HeadingTag>
      {description && (
        <p className="text-sm text-text-secondary sm:text-base">{description}</p>
      )}
    </div>
  );
}
