import { PROFILE_IDENTITY } from '../config/links';
import { ProfileAvatar } from './ProfileAvatar';

export function IdentityHeader() {
  return (
    <header className="flex flex-col items-center text-center">
      {/* Brand Eyebrow */}
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(155,92,255,0.2)] bg-white/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B21B6] shadow-[0_2px_12px_-4px_rgba(155,92,255,0.18)] backdrop-blur-md">
        <span
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-[#9B5CFF] to-[#00D9FF]"
          aria-hidden="true"
        />
        <span>{PROFILE_IDENTITY.brandName}</span>
      </div>

      {/* Primary Profile Photograph */}
      <ProfileAvatar />

      {/* Personal Identity */}
      <h1 className="text-[1.625rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[1.75rem]">
        {PROFILE_IDENTITY.fullName}
      </h1>

      <p className="mt-1.5 text-[0.9375rem] font-medium tracking-[-0.01em] text-[var(--text-secondary)]">
        {PROFILE_IDENTITY.subtitle}
      </p>
    </header>
  );
}
