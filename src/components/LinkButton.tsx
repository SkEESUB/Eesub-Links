import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { isLinkActive, type ProfileLink } from '../config/links';
import { LinkIcon } from './LinkIcon';

interface LinkButtonProps {
  link: ProfileLink;
}

export function LinkButton({ link }: LinkButtonProps) {
  const active = isLinkActive(link);

  const clayStyle = {
    '--clay-surface': link.clay.surface,
    '--clay-well': link.clay.iconWell,
    '--clay-accent': link.clay.iconColor,
    '--clay-shadow-rgb': link.clay.shadowRgb,
  } as CSSProperties;

  const iconContainer = (
    <span
      className="clay-icon-well flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[var(--clay-accent)]"
      aria-hidden="true"
    >
      <LinkIcon icon={link.icon} className="h-[20px] w-[20px]" />
    </span>
  );

  if (active) {
    const accessibleLabel = link.subtitle
      ? `${link.title} — ${link.subtitle} (opens in new tab)`
      : `${link.title} (opens in new tab)`;

    return (
      <div className="clay-card-perspective">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={accessibleLabel}
          style={clayStyle}
          className="clay-link-card clay-link-card--active group flex min-h-[74px] w-full items-center gap-3.5 rounded-[28px] px-4 py-3.5 text-left sm:px-5"
        >
          {iconContainer}

          <span className="min-w-0 flex-1">
            <span className="block text-[0.95rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              {link.title}
            </span>
            {link.subtitle ? (
              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[#5D5B78]">
                {link.subtitle}
              </span>
            ) : null}
          </span>

          <span
            className="clay-arrow-well flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--clay-accent)]"
            aria-hidden="true"
          >
            <ArrowUpRight className="clay-arrow-icon h-4 w-4" strokeWidth={2.2} />
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className="clay-card-perspective">
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${link.title} — ${link.statusLabel ?? 'Currently unavailable'}`}
        style={clayStyle}
        className="clay-link-card clay-link-card--disabled flex min-h-[74px] w-full items-center gap-3.5 rounded-[28px] px-4 py-3.5 text-left sm:px-5"
      >
        {iconContainer}

        <span className="min-w-0 flex-1">
          <span className="block text-[0.95rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            {link.title}
          </span>
          {link.subtitle ? (
            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[#5D5B78]">
              {link.subtitle}
            </span>
          ) : null}
        </span>

        {link.statusLabel ? (
          <span className="clay-pill-badge shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
            {link.statusLabel}
          </span>
        ) : null}
      </button>
    </div>
  );
}
