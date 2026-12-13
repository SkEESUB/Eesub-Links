import { FileText, Globe, Mail } from 'lucide-react';
import type { LinkIconId } from '../config/links';

interface LinkIconProps {
  icon: LinkIconId;
  className?: string;
}

export function LinkIcon({ icon, className = 'h-5 w-5' }: LinkIconProps) {
  switch (icon) {
    case 'portfolio':
    case 'globe':
      return <Globe className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'resume':
      return <FileText className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
