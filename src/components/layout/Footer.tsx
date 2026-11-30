import { Instagram } from 'lucide-react';
import { SITE_META, SOCIAL_LINKS } from '../../data/portfolio';

export function Footer() {
  const instagram = SOCIAL_LINKS.find((s) => s.label === 'Instagram');

  return (
    <footer className="bg-[#0A0A0A] py-8">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold tracking-tight text-[#F2F2ED]">
            {SITE_META.brand}
            <span className="text-[#FFFE00]">{SITE_META.brandDot}</span>
          </span>
          <span className="h-3 w-px bg-[#242424]" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#707070]">
            {SITE_META.fullName}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#707070]">
          <span>{SITE_META.location}</span>
          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#707070] transition-colors hover:text-[#F2F2ED]"
            >
              <Instagram className="h-3 w-3" />
              <span>{instagram.handle}</span>
            </a>
          )}
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
