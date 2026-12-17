import { ZenButton, ZenModal } from '@zen-ui-capri/system';
import type { Locale } from '../data/atelierData';

export interface ImprintModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly locale: Locale;
  readonly email: string;
}

export function ImprintModal({
  open,
  onClose,
  locale,
  email,
}: ImprintModalProps) {
  return (
    <ZenModal
      open={open}
      onClose={onClose}
      eyebrow={
        locale === 'en'
          ? 'LEGAL NOTICE · SWITZERLAND & EU'
          : 'RECHTLICHE ANGABEN · SCHWEIZ & EU'
      }
      title={
        locale === 'en' ? 'Imprint & Privacy' : 'Impressum & Datenschutz'
      }
      subtitle="lpabst.dev · ui.lpabst.dev · terminal.lpabst.dev · sonics.lpabst.dev"
      footer={
        <ZenButton variant="secondary" size="sm" mono onClick={onClose}>
          {locale === 'en' ? 'Close' : 'Schließen'}
        </ZenButton>
      }
    >
      <div className="space-y-4 text-sm text-[var(--zen-ink-secondary)] leading-relaxed">
        <div>
          <div className="zen-telemetry-label text-[var(--zen-ink-primary)] mb-1">
            {locale === 'en'
              ? 'RESPONSIBLE FOR CONTENT'
              : 'VERANTWORTLICH FÜR DEN INHALT'}
          </div>
          <p className="text-[var(--zen-ink-primary)] font-medium">
            Lukas Pabst
          </p>
          <p>4450 Sissach, Kanton Basel-Landschaft, Switzerland</p>
          <p className="mt-1">
            E-Mail:{' '}
            <a
              href={`mailto:${email}`}
              className="text-[var(--zen-accent-primary)] hover:underline"
            >
              {email}
            </a>
          </p>
        </div>

        <div>
          <div className="zen-telemetry-label text-[var(--zen-ink-primary)] mb-1">
            {locale === 'en'
              ? 'PURPOSE OF THIS WEBSITE'
              : 'ZWECK DIESER WEBSITE'}
          </div>
          <p>
            {locale === 'en'
              ? 'This website and its public subdomains (ui.lpabst.dev, terminal.lpabst.dev, sonics.lpabst.dev) are a non-commercial personal developer portfolio and open-source software showcase.'
              : 'Diese Website sowie ihre öffentlichen Subdomains (ui.lpabst.dev, terminal.lpabst.dev, sonics.lpabst.dev) dienen ausschließlich als nicht-kommerzielles persönliches Entwickler-Portfolio sowie zur Vorstellung eigener Software- und Open-Source-Projekte.'}
          </p>
        </div>

        <div>
          <div className="zen-telemetry-label text-[var(--zen-ink-primary)] mb-1">
            {locale === 'en'
              ? 'PRIVACY & HOSTING (CH-nDSG / GDPR)'
              : 'DATENSCHUTZ & HOSTING (CH-nDSG / DSGVO)'}
          </div>
          <p>
            {locale === 'en'
              ? 'This site uses zero tracking cookies and no advertising trackers. Anonymous, cookie-free page view telemetry is collected via Cloudflare Web Analytics. Hosting runs on a dedicated Linux server at Hetzner Online GmbH (Germany/EU) behind Cloudflare DNS/TLS protection, where technical server logs (IP address, timestamp, requested path) are processed solely to ensure secure operation and mitigate abuse.'
              : 'Diese Website verwendet keine Tracking-Cookies und keine Werbe-Tracker. Zur anonymen, cookiefreien Reichweitenmessung wird Cloudflare Web Analytics eingesetzt. Das Hosting erfolgt auf einem Server bei der Hetzner Online GmbH (Deutschland/EU) hinter Cloudflare-DNS/TLS-Schutz; technisch notwendige Server-Logs (IP-Adresse, Zeitpunkt, aufgerufener Pfad) werden ausschließlich zur sicheren Bereitstellung und Missbrauchsabwehr verarbeitet.'}
          </p>
        </div>

        <div>
          <div className="zen-telemetry-label text-[var(--zen-ink-primary)] mb-1">
            {locale === 'en' ? 'OPEN SOURCE LICENSE' : 'OPEN-SOURCE-LIZENZ'}
          </div>
          <p>
            {locale === 'en'
              ? 'Source code across linked public repositories is released under the MIT License unless stated otherwise.'
              : 'Der Quellcode der verlinkten öffentlichen Repositories steht, sofern nicht anders angegeben, unter der MIT-Lizenz.'}
          </p>
          <p className="mt-2">
            {locale === 'en'
              ? "Ongoing development and deployment configurations live in private repositories. Public GitHub repositories are updated as squashed release snapshots of the current live build so clones stay fast and clean. Version history and milestones are documented in each repository's CHANGELOG.md."
              : 'Die laufende Entwicklung sowie Deployment-Konfigurationen liegen in privaten Repositories. Öffentliche GitHub-Repositories werden als gebündelte Release-Snapshots des jeweiligen Live-Stands aktualisiert, damit Clones schnell und übersichtlich bleiben. Versionshistorie und Meilensteine sind in der jeweiligen CHANGELOG.md dokumentiert.'}
          </p>
        </div>
      </div>
    </ZenModal>
  );
}
