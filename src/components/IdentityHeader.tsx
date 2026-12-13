import { PROFILE_IDENTITY } from '../config/links';
import { ProfileAvatar } from './ProfileAvatar';

export function IdentityHeader() {
  const nameParts = PROFILE_IDENTITY.fullName.trim().split(' ');
  const lastWord = nameParts.pop() ?? '';
  const leadingWords = nameParts.join(' ');

  return (
    <header className="flex flex-col items-center text-center">
      {/* Sculpted clay brand pill */}
      <div className="clay-pill-badge mb-2.5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C4B9E] sm:mb-4 sm:px-4 sm:py-1.5">
        <span
          className="h-2 w-2 rounded-full bg-[#A78BFA] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.85),0_1px_3px_rgba(109,74,255,0.35)]"
          aria-hidden="true"
        />
        <span>{PROFILE_IDENTITY.brandName}</span>
      </div>

      {/* Raised clay portrait */}
      <ProfileAvatar />

      {/* Personal Identity + Decorative Blue Checkmark */}
      <h1 className="text-[1.45rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[1.75rem]">
        {leadingWords ? `${leadingWords} ` : ''}
        <span className="inline-flex items-center whitespace-nowrap">
          <span>{lastWord}</span>
          <span
            className="ml-1.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-[0_2px_6px_rgba(37,99,235,0.35),inset_1px_1px_2px_rgba(255,255,255,0.65)] sm:h-[20px] sm:w-[20px]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5"
            >
              <path
                d="M4 8.2L6.6 10.8L12 5.2"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      </h1>

      <p className="mt-0.5 text-[0.8125rem] font-medium tracking-[-0.01em] text-[var(--text-secondary)] sm:mt-1.5 sm:text-[0.9375rem]">
        {PROFILE_IDENTITY.subtitle}
      </p>
    </header>
  );
}
