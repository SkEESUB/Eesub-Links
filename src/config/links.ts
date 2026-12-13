export type LinkIconId = 'portfolio' | 'resume' | 'whatsapp' | 'instagram' | 'globe' | 'mail';

export interface ClayTheme {
  /** Base pastel accent color from the design system */
  pastel: string;
  /** Light sculpted clay card surface */
  surface: string;
  /** Raised icon well surface */
  iconWell: string;
  /** Deeper matching pastel color for crisp icons & arrows */
  iconColor: string;
  /** RGB triplet for subtle clay shadows */
  shadowRgb: string;
  /** Accent neon color for the moving half-border light */
  neonHex: string;
  /** RGB triplet for the moving half-border light */
  neonRgb: string;
}

export interface ProfileLink {
  /** Unique identifier for React keys and accessibility hooks */
  id: string;
  /** Primary label displayed on the clay card */
  title: string;
  /** Full description shown on tablet/desktop */
  subtitle?: string;
  /** Concise description shown on compact mobile viewports */
  mobileSubtitle?: string;
  /** Destination URL. Leave undefined or empty when unconfigured */
  url?: string;
  /** Icon key rendered by LinkIcon */
  icon: LinkIconId;
  /** Individual pastel clay & border-light theme */
  clay: ClayTheme;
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
  avatarPath: '/images/profile.webp',
  avatarAlt: 'Shaik Eesub Vali profile photograph',
} as const;

/**
 * Centralized link configuration for Eesub Links.
 *
 * To edit a link: update `title`, `subtitle`, `mobileSubtitle`, `url`, `icon`, or `clay`.
 * To reorder links: update each item's `order` number.
 * To disable a link: set `enabled: false`.
 * To add a link: append a new ProfileLink object with a unique `id`.
 */
export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'portfolio',
    title: 'My Portfolio',
    subtitle: 'Explore my work and digital portfolio.',
    mobileSubtitle: 'Explore my work.',
    url: 'https://eesub-labs-teal.vercel.app/',
    icon: 'portfolio',
    clay: {
      pastel: '#A78BFA',
      surface: '#EFEAFF',
      iconWell: '#E4DBFF',
      iconColor: '#6D4AFF',
      shadowRgb: '140, 114, 232',
      neonHex: '#9B5CFF',
      neonRgb: '155, 92, 255',
    },
    enabled: true,
    order: 1,
  },
  {
    id: 'resume',
    title: 'My Resume',
    subtitle: 'View my resume and professional experience.',
    mobileSubtitle: 'View my resume.',
    url: 'https://drive.google.com/file/d/1CLDm-66yL1v8yC_KfAGz-zioD1IuP52e/view?usp=drivesdk',
    icon: 'resume',
    clay: {
      pastel: '#83DDF2',
      surface: '#E5F8FD',
      iconWell: '#D2F2FB',
      iconColor: '#0E86A8',
      shadowRgb: '105, 195, 222',
      neonHex: '#00D9FF',
      neonRgb: '0, 217, 255',
    },
    enabled: true,
    order: 2,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    subtitle: "Let's connect and chat with me.",
    mobileSubtitle: "Let's connect.",
    url: 'https://wa.me/919505561854',
    icon: 'whatsapp',
    clay: {
      pastel: '#9BE7BE',
      surface: '#E8FAEF',
      iconWell: '#D6F5E3',
      iconColor: '#1B8A4E',
      shadowRgb: '112, 202, 154',
      neonHex: '#25D366',
      neonRgb: '37, 211, 102',
    },
    enabled: true,
    order: 3,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    subtitle: 'Follow my updates and behind-the-scenes.',
    mobileSubtitle: 'Follow my updates.',
    url: 'https://www.instagram.com/cubic_soul_?jplx=M3Y3ejhucXJ0Nm5n',
    icon: 'instagram',
    clay: {
      pastel: '#F5A9D0',
      surface: '#FCECF4',
      iconWell: '#F9DCEB',
      iconColor: '#C9387D',
      shadowRgb: '218, 138, 182',
      neonHex: '#FF4D9D',
      neonRgb: '255, 77, 157',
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
