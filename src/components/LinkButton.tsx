import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { isLinkActive, type ProfileLink } from '../config/links';
import { LinkIcon } from './LinkIcon';

interface LinkButtonProps {
  link: ProfileLink;
  index: number;
}

const BORDER_ORBIT_TIMINGS = [
  { duration: '5.2s', delay: '0s' },
  { duration: '5.8s', delay: '-1.6s' },
  { duration: '5.0s', delay: '-3.1s' },
  { duration: '6.0s', delay: '-4.2s' },
];

export function LinkButton({ link, index }: LinkButtonProps) {
  const active = isLinkActive(link);
  const borderOrbit = BORDER_ORBIT_TIMINGS[index % BORDER_ORBIT_TIMINGS.length];

  const clayStyle = {
    '--clay-surface': link.clay.surface,
    '--clay-well': link.clay.iconWell,
    '--clay-accent': link.clay.iconColor,
    '--clay-shadow-rgb': link.clay.shadowRgb,
    '--neon-color': link.clay.neonHex,
    '--neon-rgb': link.clay.neonRgb,
    '--border-orbit-duration': borderOrbit.duration,
    '--border-orbit-delay': borderOrbit.delay,
  } as CSSProperties;

  const iconContainer = (
    <span
      className="clay-icon-well relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] text-[var(--clay-accent)] sm:h-11 sm:w-11 sm:rounded-[14px]"
      aria-hidden="true"
    >
      <LinkIcon icon={link.icon} className="h-[19px] w-[19px] sm:h-[20px] sm:w-[20px]" />
    </span>
  );

  const subtitleContent = link.mobileSubtitle ? (
    <>
      <span className="mt-0.5 block text-[0.75rem] leading-snug text-[#5D5B78] sm:hidden">
        {link.mobileSubtitle}
      </span>
      <span className="mt-0.5 hidden text-[0.8125rem] leading-snug text-[#5D5B78] sm:block">
        {link.subtitle}
      </span>
    </>
  ) : link.subtitle ? (
    <span className="mt-0.5 block text-[0.75rem] leading-snug text-[#5D5B78] sm:text-[0.8125rem]">
      {link.subtitle}
    </span>
  ) : null;

  if (active) {
    const accessibleLabel = link.subtitle
      ? `${link.title} — ${link.subtitle} (opens in new tab)`
      : `${link.title} (opens in new tab)`;

    return (
      <div className="clay-card-perspective" style={clayStyle}>
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={accessibleLabel}
          className="clay-link-card clay-link-card--active group flex min-h-[54px] w-full items-center gap-2.5 rounded-[20px] px-3 py-2 text-left sm:min-h-[64px] sm:gap-3 sm:rounded-[24px] sm:px-4 sm:py-3"
        >
          <span className="clay-half-neon-border" aria-hidden="true" />

          {iconContainer}

          <span className="relative z-10 min-w-0 flex-1">
            <span className="block text-[0.9375rem] leading-tight font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[0.95rem]">
              {link.title}
            </span>
            {subtitleContent}
          </span>

          <span
            className="clay-arrow-well relative z-10 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-[var(--clay-accent)] sm:h-7 sm:w-7"
            aria-hidden="true"
          >
            <ArrowUpRight className="clay-arrow-icon h-[15px] w-[15px] sm:h-4 sm:w-4" strokeWidth={2.2} />
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className="clay-card-perspective" style={clayStyle}>
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${link.title} — ${link.statusLabel ?? 'Currently unavailable'}`}
        className="clay-link-card clay-link-card--disabled flex min-h-[54px] w-full items-center gap-2.5 rounded-[20px] px-3 py-2 text-left sm:min-h-[64px] sm:gap-3 sm:rounded-[24px] sm:px-4 sm:py-3"
      >
        <span className="clay-half-neon-border" aria-hidden="true" />

        {iconContainer}

        <span className="relative z-10 min-w-0 flex-1">
          <span className="block text-[0.9375rem] leading-tight font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[0.95rem]">
            {link.title}
          </span>
          {subtitleContent}
        </span>

        {link.statusLabel ? (
          <span className="clay-pill-badge relative z-10 shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
            {link.statusLabel}
          </span>
        ) : null}
      </button>
    </div>
  );
}
