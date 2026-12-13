export type LinkIconId = 'portfolio' | 'resume' | 'whatsapp' | 'instagram' | 'globe' | 'mail';

export interface LinkAccent {
  /** Primary hex accent color */
  hex: string;
  /** RGB triplet for alpha-blended glass, borders, and ambient glow */
  rgb: string;
}

export interface ProfileLink {
  /** Unique identifier for React keys and accessibility hooks */
  id: string;
  /** Primary label displayed on the card */
  title: string;
  /** Supporting description */
  subtitle?: string;
  /** Destination URL. Leave undefined or empty when unconfigured */
  url?: string;
  /** Icon key rendered by LinkIcon */
  icon: LinkIconId;
  /** Individual card neon accent color */
  accent: LinkAccent;
  /** Toggle interactivity; unconfigured links stay inactive */
  enabled: boolean;
  /** Display sort order (ascending) */
  order: number;
  /** Optional status label shown only if a link is intentionally disabled */
  statusLabel?: string;
}

export const PROFILE_IDENTITY = {
  brandName: 'Eesub Links',
  fullName: 'Shaik Eesub Vali',
  subtitle: 'Frontend Developer · AI Product Builder',
  /**
   * Place your genuine profile photograph at:
   *   public/images/profile.jpg
   * (or update this path to match your filename, e.g. '/images/eesub.png')
   */
  avatarPath: '/images/profile.jpg',
  avatarAlt: 'Shaik Eesub Vali profile photograph',
} as const;

/**
 * Centralized link configuration for Eesub Links.
 *
 * To edit a link: update `title`, `subtitle`, `url`, `icon`, or `accent`.
 * To reorder links: update each item's `order` number.
 * To disable a link: set `enabled: false`.
 * To add a link: append a new ProfileLink object with a unique `id`.
 */
export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'portfolio',
    title: 'My Portfolio',
    subtitle: 'Explore my work and digital portfolio.',
    url: 'https://eesub-labs-teal.vercel.app/',
    icon: 'portfolio',
    accent: {
      hex: '#9B5CFF',
      rgb: '155, 92, 255',
    },
    enabled: true,
    order: 1,
  },
  {
    id: 'resume',
    title: 'My Resume',
    subtitle: 'View my resume and professional experience.',
    url: 'https://drive.google.com/file/d/1CLDm-66yL1v8yC_KfAGz-zioD1IuP52e/view?usp=drivesdk',
    icon: 'resume',
    accent: {
      hex: '#00D9FF',
      rgb: '0, 217, 255',
    },
    enabled: true,
    order: 2,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    subtitle: "Let's connect and chat with me.",
    url: 'https://wa.me/919505561854',
    icon: 'whatsapp',
    accent: {
      hex: '#25D366',
      rgb: '37, 211, 102',
    },
    enabled: true,
    order: 3,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    subtitle: 'Follow my updates and behind-the-scenes.',
    url: 'https://www.instagram.com/cubic_soul_?jplx=M3Y3ejhucXJ0Nm5n',
    icon: 'instagram',
    accent: {
      hex: '#FF4D9D',
      rgb: '255, 77, 157',
    },
    enabled: true,
    order: 4,
  },
];

/**
 * Returns links sorted by `order` ascending.
 * A link is considered active only when `enabled === true` and `url` is a valid http(s) URL.
 */
export function getSortedLinks(links: ProfileLink[] = PROFILE_LINKS): ProfileLink[] {
  return [...links].sort((a, b) => a.order - b.order);
}

export function isLinkActive(link: ProfileLink): link is ProfileLink & { url: string } {
  if (!link.enabled || !link.url) return false;
  return /^https?:\/\//i.test(link.url.trim());
}
