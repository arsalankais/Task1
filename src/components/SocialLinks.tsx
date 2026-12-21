import {PROFILE, type TechIconKey} from '../data/profile';
import {TechIcon} from './TechIcons';

interface SocialItem {
  id: 'linkedin' | 'github' | 'email';
  label: string;
  tooltip: string;
  href: string;
  icon: TechIconKey;
  external: boolean;
}

const SOCIAL_ITEMS: readonly SocialItem[] = [
  {
    id: 'linkedin',
    label: 'Open Arsalan Kais LinkedIn profile in a new tab',
    tooltip: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'github',
    label: 'Open Arsalan Kais GitHub profile in a new tab',
    tooltip: 'GitHub',
    href: PROFILE.githubUrl,
    icon: 'github',
    external: true,
  },
  {
    id: 'email',
    label: `Compose an email to ${PROFILE.email} in Gmail (opens in a new tab)`,
    tooltip: 'Email',
    href: PROFILE.gmailComposeUrl,
    icon: 'gmail',
    external: true,
  },
] as const;

export function SocialLinks() {
  return (
    <div
      className="flex items-center gap-3"
      role="group"
      aria-label="Social links"
    >
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          aria-label={item.label}
          title={item.tooltip}
          data-tooltip={item.tooltip}
          className="social-tooltip group inline-flex h-11 w-11 items-center justify-center rounded-[5px] border border-[#D5D5D5] bg-[#FFFFFF] shadow-[0_6px_18px_-10px_rgba(17,17,17,0.16)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-[#111111]/65 hover:shadow-[0_12px_24px_-12px_rgba(17,17,17,0.3)] active:translate-y-0 active:scale-95 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_8px_20px_-12px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/70"
        >
          <TechIcon
            name={item.icon}
            className="h-[20px] w-[20px] transition-transform duration-250 ease-out group-hover:scale-110"
          />
        </a>
      ))}
    </div>
  );
}
