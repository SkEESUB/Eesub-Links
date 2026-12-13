import { useState } from 'react';
import { PROFILE_IDENTITY } from '../config/links';

interface ProfileAvatarProps {
  src?: string;
  alt?: string;
}

/**
 * Primary profile photograph component with a raised clay frame.
 * Place your genuine photograph at `public/images/profile.jpg` (configured in `src/config/links.ts`).
 * Until supplied, renders a sculpted pastel clay portrait placeholder.
 */
export function ProfileAvatar({
  src = PROFILE_IDENTITY.avatarPath,
  alt = PROFILE_IDENTITY.avatarAlt,
}: ProfileAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative mb-2.5 flex items-center justify-center sm:mb-4">
      {/* Raised clay outer ring */}
      <div className="clay-avatar-frame rounded-full p-1.5 sm:p-2">
        <div className="clay-avatar-well relative h-16 w-16 overflow-hidden rounded-full sm:h-[96px] sm:w-[96px]">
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
              aria-label="Shaik Eesub Vali clay portrait placeholder"
            >
              {/* Soft sculpted clay portrait silhouette */}
              <svg
                viewBox="0 0 96 96"
                fill="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="clayHead" x1="34" y1="22" x2="62" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C4B5FD" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <linearGradient id="clayShoulders" x1="24" y1="54" x2="72" y2="88" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A78BFA" />
                    <stop offset="100%" stopColor="#83DDF2" />
                  </linearGradient>
                </defs>
                {/* Soft clay head */}
                <circle cx="48" cy="36" r="15" fill="url(#clayHead)" />
                <ellipse cx="43.5" cy="31" rx="4.5" ry="2.8" fill="#FFFFFF" fillOpacity="0.45" />
                {/* Soft clay shoulders */}
                <path
                  d="M21 84C21 67.4315 33.0883 55 48 55C62.9117 55 75 67.4315 75 84"
                  fill="url(#clayShoulders)"
                />
                <path
                  d="M32 65C36 60.5 41.5 58.5 48 58.5"
                  stroke="#FFFFFF"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
