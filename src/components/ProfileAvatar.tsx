import { useState } from 'react';
import { PROFILE_IDENTITY } from '../config/links';

interface ProfileAvatarProps {
  src?: string;
  alt?: string;
}

/**
 * Primary profile photograph component.
 * Place your genuine photograph at `public/images/profile.jpg` (configured in `src/config/links.ts`).
 * Until supplied, renders a refined, intentional portrait-silhouette placeholder.
 */
export function ProfileAvatar({
  src = PROFILE_IDENTITY.avatarPath,
  alt = PROFILE_IDENTITY.avatarAlt,
}: ProfileAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative mb-5 flex items-center justify-center">
      {/* Soft purple/cyan ambient glow behind the portrait */}
      <div
        className="pointer-events-none absolute -inset-3.5 rounded-full bg-gradient-to-tr from-[rgba(155,92,255,0.36)] via-[rgba(0,217,255,0.24)] to-[rgba(255,77,157,0.18)] opacity-85 blur-xl"
        aria-hidden="true"
      />

      {/* Gradient border ring */}
      <div className="relative rounded-full bg-gradient-to-tr from-[#9B5CFF] via-[#7C3AED] to-[#00D9FF] p-[3px] shadow-[0_16px_36px_-10px_rgba(109,40,217,0.34),0_6px_16px_-4px_rgba(0,217,255,0.22)]">
        <div className="relative h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-[#F7F3FF] via-[#EFE9FF] to-[#E4F8FD] ring-2 ring-white/95 sm:h-[106px] sm:w-[106px]">
          {!hasError ? (
            <img
              src={src}
              alt={alt}
              onError={() => setHasError(true)}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden"
              role="img"
              aria-label="Shaik Eesub Vali profile portrait placeholder"
            >
              {/* Soft inner atmospheric sheen */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.9),transparent_60%)]"
                aria-hidden="true"
              />
              {/* Intentional abstract portrait silhouette */}
              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="relative h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="avatarSilhouette" x1="20" y1="16" x2="60" y2="74" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9B5CFF" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.48" />
                  </linearGradient>
                </defs>
                <circle cx="40" cy="30" r="13" fill="url(#avatarSilhouette)" />
                <path
                  d="M17 70C17 56.7452 27.2975 46 40 46C52.7025 46 63 56.7452 63 70"
                  fill="url(#avatarSilhouette)"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
