import {
  Award,
  Clock,
  Download,
  ExternalLink as ExternalLinkIcon,
  FileCheck2,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { certificates } from '../../data/certificates';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

function isImageAsset(filename) {
  const lower = String(filename ?? '').toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function getFileExtensionLabel(filename) {
  const parts = String(filename ?? '').split('.');
  return parts.length > 1 ? parts.pop().toUpperCase() : 'FILE';
}

function CertificateAssetFooter({ cert }) {
  const formatLabel = getFileExtensionLabel(cert.sourceFilename);
  const isImage = isImageAsset(cert.sourceFilename);

  if (cert.assetAvailable) {
    return (
      <div className="space-y-3 border-t border-border pt-4">
        {isImage ? (
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-surface-muted">
            <img
              src={cert.assetPath}
              alt={`${cert.title} certificate`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-accent-text">
            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{formatLabel} Credential Ready</span>
          </span>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <ExternalLink
            href={cert.assetPath}
            className="font-mono text-xs font-medium text-primary hover:underline"
          >
            <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>View Certificate</span>
          </ExternalLink>

          <Button
            href={cert.assetPath}
            download={cert.sourceFilename}
            variant="secondary"
            size="sm"
            leftIcon={<Download className="h-3.5 w-3.5" />}
          >
            Download
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
      <div className="flex min-w-0 items-center gap-2">
        {isImage ? (
          <ImageIcon className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
        ) : (
          <FileText className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
        )}
        <span
          className="truncate font-mono text-[11px] text-text-muted"
          title={cert.sourceFilename}
        >
          {cert.sourceFilename}
        </span>
      </div>

      <Badge variant="warning">Pending Upload</Badge>
    </div>
  );
}

export function CertificationsSection({ items = certificates }) {
  return (
    <SectionContainer
      id="certifications"
      labelledBy="certifications-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Learning"
            heading="Certifications"
            headingId="certifications-heading"
            description="Six verified credentials across software engineering, deep learning, design thinking, incubation, and CAD."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.04} className="h-full">
              <TiltCard maxTilt={2}>
                <article className="glass-panel relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/45">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-75"
                  />

                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="gradient-brand inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[var(--shadow-sm)]"
                      >
                        <Award className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-text-muted">{cert.year}</span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="tech-label text-accent-text">{cert.provider}</p>
                      <h3 className="font-heading text-lg font-bold leading-snug text-text">
                        {cert.title}
                      </h3>
                    </div>

                    {(cert.award || cert.score || cert.duration) && (
                      <div className="flex flex-wrap gap-1.5">
                        {cert.award && (
                          <Badge variant="success" icon={<Award className="h-3 w-3" />}>
                            {cert.award}
                          </Badge>
                        )}
                        {cert.score && <Badge variant="primary">Score: {cert.score}</Badge>}
                        {cert.duration && (
                          <Badge variant="default" icon={<Clock className="h-3 w-3" />}>
                            {cert.duration}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <CertificateAssetFooter cert={cert} />
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
