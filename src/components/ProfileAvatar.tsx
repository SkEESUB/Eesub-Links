import { PROFILE_IDENTITY } from '../config/links';

interface ProfileAvatarProps {
  src?: string;
  alt?: string;
}

/**
 * Primary profile photograph component with a raised claymorphism frame.
 * Uses the optimized local WebP portrait at `public/images/profile.webp`.
 */
export function ProfileAvatar({
  src = PROFILE_IDENTITY.avatarPath,
  alt = PROFILE_IDENTITY.avatarAlt,
}: ProfileAvatarProps) {
  return (
    <div className="relative mb-2.5 flex items-center justify-center sm:mb-4">
      {/* Raised clay outer ring */}
      <div className="clay-avatar-frame rounded-full p-[5px] sm:p-2">
        <div className="clay-avatar-well relative h-[78px] w-[78px] overflow-hidden rounded-full sm:h-[96px] sm:w-[96px]">
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[42%_10%]"
          />
        </div>
      </div>
    </div>
  );
}
