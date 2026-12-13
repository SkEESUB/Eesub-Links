import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { isLinkActive, type ProfileLink } from '../config/links';
import { LinkIcon } from './LinkIcon';

interface LinkButtonProps {
  link: ProfileLink;
  index: number;
}

export function LinkButton({ link, index }: LinkButtonProps) {
  const active = isLinkActive(link);

  const cardStyle = {
    '--card-accent': link.accent.hex,
    '--card-rgb': link.accent.rgb,
    '--float-delay': `${(index * 0.85).toFixed(2)}s`,
  } as CSSProperties;

  const iconContainer = (
    <span
      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(var(--card-rgb),0.4)] bg-[rgba(var(--card-rgb),0.14)] text-[var(--card-accent)] shadow-[0_0_20px_-2px_rgba(var(--card-rgb),0.48)]"
      aria-hidden="true"
    >
      <LinkIcon icon={link.icon} className="h-[19px] w-[19px]" />
    </span>
  );

  if (active) {
    const accessibleLabel = link.subtitle
      ? `${link.title} — ${link.subtitle} (opens in new tab)`
      : `${link.title} (opens in new tab)`;

    return (
      <div className="neon-float-wrap" style={cardStyle}>
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={accessibleLabel}
          className="neon-card neon-card--active group flex min-h-[72px] w-full items-center gap-3.5 rounded-[34px] px-4 py-3.5 text-left sm:px-5"
        >
          <span className="neon-border-ring" aria-hidden="true" />

          {iconContainer}

          <span className="relative z-10 min-w-0 flex-1">
            <span className="block text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              {link.title}
            </span>
            {link.subtitle ? (
              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[var(--text-secondary)]">
                {link.subtitle}
              </span>
            ) : null}
          </span>

          <span
            className="neon-card__arrow relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(var(--card-rgb),0.22)] bg-[rgba(var(--card-rgb),0.1)] text-[var(--card-accent)]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.1} />
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className="neon-float-wrap" style={cardStyle}>
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${link.title} — ${link.statusLabel ?? 'Currently unavailable'}`}
        className="neon-card neon-card--disabled flex min-h-[72px] w-full items-center gap-3.5 rounded-[34px] px-4 py-3.5 text-left sm:px-5"
      >
        <span className="neon-border-ring neon-border-ring--muted" aria-hidden="true" />

        {iconContainer}

        <span className="relative z-10 min-w-0 flex-1">
          <span className="block text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            {link.title}
          </span>
          {link.subtitle ? (
            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[var(--text-secondary)]">
              {link.subtitle}
            </span>
          ) : null}
        </span>

        {link.statusLabel ? (
          <span className="relative z-10 shrink-0 rounded-full border border-[rgba(var(--card-rgb),0.26)] bg-white/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.01em] text-[var(--text-secondary)]">
            {link.statusLabel}
          </span>
        ) : null}
      </button>
    </div>
  );
}
