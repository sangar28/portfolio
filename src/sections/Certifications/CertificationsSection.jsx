import { Award, Clock, Download, ExternalLink as ExternalLinkIcon, FileCheck2, FileText, Image as ImageIcon } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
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

function CertificatePreview({ cert }) {
  const formatLabel = getFileExtensionLabel(cert.sourceFilename);
  const isImage = isImageAsset(cert.sourceFilename);

  if (cert.assetAvailable) {
    if (isImage) {
      return (
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface-muted">
          <img
            src={cert.assetPath}
            alt={`${cert.title} certificate`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-lg border border-border bg-surface-elevated/60 p-3.5 workspace-grid-bg">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-primary">
            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{formatLabel} Document</span>
          </span>
          <Badge variant="success">Available</Badge>
        </div>
        <p className="truncate font-mono text-[11px] text-text-secondary">
          {cert.sourceFilename}
        </p>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-lg border border-dashed border-border-strong bg-surface-muted/75 p-3.5 workspace-grid-bg">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
          {isImage ? (
            <ImageIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          ) : (
            <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          )}
          <span>{formatLabel} Credential</span>
        </span>
        <Badge variant="warning">Pending Upload</Badge>
      </div>

      <div className="space-y-1">
        <p className="font-mono text-[11px] text-text-secondary truncate" title={cert.sourceFilename}>
          {cert.sourceFilename}
        </p>
        <p className="text-[11px] text-text-muted">
          Preview &amp; download activate once file is added to public/assets/certificates/.
        </p>
      </div>
    </div>
  );
}

export function CertificationsSection({ items = certificates }) {
  return (
    <SectionContainer
      id="certifications"
      labelledBy="certifications-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="06 / Certifications"
            heading="Credential Library"
            headingId="certifications-heading"
            description="Verified technical, design, and engineering certifications across Java algorithms, AI, incubation, and CAD."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.04} className="h-full">
              <article className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/45">
                <div className="space-y-4">
                  <CertificatePreview cert={cert} />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="tech-label text-primary">{cert.provider}</span>
                      <span className="font-mono text-xs text-text-muted">{cert.year}</span>
                    </div>

                    <h3 className="font-heading text-base font-semibold leading-snug text-text">
                      {cert.title}
                    </h3>

                    {(cert.award || cert.score || cert.duration) && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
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
                </div>

                <div className="border-t border-border pt-3.5">
                  {cert.assetAvailable ? (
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
                  ) : (
                    <p className="font-mono text-[11px] text-text-muted">
                      Original document not yet uploaded to workspace
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
