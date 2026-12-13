import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { isLinkActive, type ProfileLink } from '../config/links';
import { LinkIcon } from './LinkIcon';

interface LinkButtonProps {
  link: ProfileLink;
  index: number;
}

const CARD_FLOAT_TIMINGS = [
  { duration: '4.2s', delay: '0s' },
  { duration: '4.6s', delay: '-1.2s' },
  { duration: '4.0s', delay: '-2.5s' },
  { duration: '4.8s', delay: '-3.7s' },
];

const ICON_FLOAT_TIMINGS = [
  { duration: '2.9s', delay: '-0.3s' },
  { duration: '3.3s', delay: '-1.4s' },
  { duration: '2.7s', delay: '-2.1s' },
  { duration: '3.5s', delay: '-0.8s' },
];

export function LinkButton({ link, index }: LinkButtonProps) {
  const active = isLinkActive(link);
  const cardFloat = CARD_FLOAT_TIMINGS[index % CARD_FLOAT_TIMINGS.length];
  const iconFloat = ICON_FLOAT_TIMINGS[index % ICON_FLOAT_TIMINGS.length];

  const clayStyle = {
    '--clay-surface': link.clay.surface,
    '--clay-well': link.clay.iconWell,
    '--clay-accent': link.clay.iconColor,
    '--clay-shadow-rgb': link.clay.shadowRgb,
    '--card-float-duration': cardFloat.duration,
    '--card-float-delay': cardFloat.delay,
    '--icon-float-duration': iconFloat.duration,
    '--icon-float-delay': iconFloat.delay,
  } as CSSProperties;

  const iconContainer = (
    <span
      className="clay-icon-well flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[var(--clay-accent)] sm:h-12 sm:w-12 sm:rounded-2xl"
      aria-hidden="true"
    >
      <span className="clay-icon-bob flex items-center justify-center">
        <LinkIcon icon={link.icon} className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px]" />
      </span>
    </span>
  );

  const subtitleContent = link.mobileSubtitle ? (
    <>
      <span className="mt-0.5 block text-[0.78rem] leading-snug text-[#5D5B78] sm:hidden">
        {link.mobileSubtitle}
      </span>
      <span className="mt-0.5 hidden text-[0.8125rem] leading-snug text-[#5D5B78] sm:block">
        {link.subtitle}
      </span>
    </>
  ) : link.subtitle ? (
    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[#5D5B78]">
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
          className="clay-link-card clay-link-card--active group flex min-h-[62px] w-full items-center gap-3 rounded-[24px] px-3.5 py-2.5 text-left sm:min-h-[74px] sm:gap-3.5 sm:rounded-[28px] sm:px-5 sm:py-3.5"
        >
          {iconContainer}

          <span className="min-w-0 flex-1">
            <span className="block text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[0.95rem]">
              {link.title}
            </span>
            {subtitleContent}
          </span>

          <span
            className="clay-arrow-well flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--clay-accent)] sm:h-8 sm:w-8"
            aria-hidden="true"
          >
            <ArrowUpRight className="clay-arrow-icon h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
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
        className="clay-link-card clay-link-card--disabled flex min-h-[62px] w-full items-center gap-3 rounded-[24px] px-3.5 py-2.5 text-left sm:min-h-[74px] sm:gap-3.5 sm:rounded-[28px] sm:px-5 sm:py-3.5"
      >
        {iconContainer}

        <span className="min-w-0 flex-1">
          <span className="block text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[0.95rem]">
            {link.title}
          </span>
          {subtitleContent}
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
