import { PROFILE_IDENTITY } from '../config/links';
import { ProfileAvatar } from './ProfileAvatar';

export function IdentityHeader() {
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

      {/* Personal Identity */}
      <h1 className="text-[1.5625rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[1.75rem]">
        {PROFILE_IDENTITY.fullName}
      </h1>

      <p className="mt-0.5 text-[0.8125rem] font-medium tracking-[-0.01em] text-[var(--text-secondary)] sm:mt-1.5 sm:text-[0.9375rem]">
        {PROFILE_IDENTITY.subtitle}
      </p>
    </header>
  );
}
