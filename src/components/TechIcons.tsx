import type {TechIconKey} from '../data/profile';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

/**
 * Subtle light/dark-aware tinted tile classes matching each technology's brand color.
 * Keeps Jet Black & Platinum card chrome warm and cohesive while letting the icons pop.
 */
export function getTechBadgeClasses(name: TechIconKey): string {
  switch (name) {
    case 'html5':
      return 'border border-[#E34F26]/20 bg-[#E34F26]/10 group-hover:bg-[#E34F26]/16 dark:border-[#E34F26]/30 dark:bg-[#E34F26]/18 dark:group-hover:bg-[#E34F26]/26';
    case 'css3':
      return 'border border-[#1572B6]/20 bg-[#1572B6]/10 group-hover:bg-[#1572B6]/16 dark:border-[#33A9DC]/30 dark:bg-[#1572B6]/22 dark:group-hover:bg-[#1572B6]/32';
    case 'javascript':
      return 'border border-[#E5C700]/35 bg-[#F7DF1E]/22 group-hover:bg-[#F7DF1E]/32 dark:border-[#F7DF1E]/30 dark:bg-[#F7DF1E]/18 dark:group-hover:bg-[#F7DF1E]/26';
    case 'typescript':
      return 'border border-[#3178C6]/22 bg-[#3178C6]/10 group-hover:bg-[#3178C6]/18 dark:border-[#3178C6]/35 dark:bg-[#3178C6]/22 dark:group-hover:bg-[#3178C6]/32';
    case 'react':
      return 'border border-[#087EA4]/22 bg-[#087EA4]/10 group-hover:bg-[#087EA4]/16 dark:border-[#61DAFB]/30 dark:bg-[#61DAFB]/16 dark:group-hover:bg-[#61DAFB]/24';
    case 'tailwind':
      return 'border border-[#06B6D4]/22 bg-[#06B6D4]/10 group-hover:bg-[#06B6D4]/18 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/16 dark:group-hover:bg-[#38BDF8]/26';
    case 'nodejs':
      return 'border border-[#339933]/22 bg-[#339933]/10 group-hover:bg-[#339933]/18 dark:border-[#68C25B]/30 dark:bg-[#339933]/20 dark:group-hover:bg-[#339933]/30';
    case 'express':
      return 'border border-[#D5D5D5] bg-[#F2F2F2] group-hover:border-[#111111]/40 dark:border-[#303030] dark:bg-[#141414] dark:group-hover:border-[#EAEAEA]/50';
    case 'mongodb':
      return 'border border-[#47A248]/22 bg-[#47A248]/10 group-hover:bg-[#47A248]/18 dark:border-[#00ED64]/30 dark:bg-[#00ED64]/14 dark:group-hover:bg-[#00ED64]/24';
    case 'mysql':
      return 'border border-[#00758F]/22 bg-[#00758F]/10 group-hover:bg-[#00758F]/18 dark:border-[#4DB6CC]/30 dark:bg-[#00758F]/20 dark:group-hover:bg-[#00758F]/30';
    case 'git':
      return 'border border-[#F05032]/22 bg-[#F05032]/10 group-hover:bg-[#F05032]/18 dark:border-[#F05032]/30 dark:bg-[#F05032]/18 dark:group-hover:bg-[#F05032]/28';
    case 'github':
      return 'border border-[#D5D5D5] bg-[#F2F2F2] group-hover:border-[#111111]/40 dark:border-[#303030] dark:bg-[#141414] dark:group-hover:border-[#EAEAEA]/50';
    case 'linkedin':
      return 'border border-[#0A66C2]/22 bg-[#0A66C2]/10 group-hover:bg-[#0A66C2]/18 dark:border-[#3B92E8]/32 dark:bg-[#0A66C2]/22 dark:group-hover:bg-[#0A66C2]/32';
    case 'gmail':
      return 'border border-[#EA4335]/20 bg-[#EA4335]/10 group-hover:bg-[#EA4335]/16 dark:border-[#EA4335]/30 dark:bg-[#EA4335]/18 dark:group-hover:bg-[#EA4335]/26';
    case 'vscode':
      return 'border border-[#007ACC]/22 bg-[#007ACC]/10 group-hover:bg-[#007ACC]/18 dark:border-[#38A5FF]/30 dark:bg-[#007ACC]/20 dark:group-hover:bg-[#007ACC]/30';
  }
}

export function TechIcon({name, className = 'h-5 w-5'}: TechIconProps) {
  switch (name) {
    case 'html5':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#E34F26"
            d="M3.2 2l1.6 17.9L12 22l7.2-2.1L20.8 2H3.2z"
          />
          <path
            fill="#EF652A"
            d="M12 20.4l5.8-1.6 1.4-15.4H12v17z"
          />
          <path
            fill="#FFFFFF"
            d="M12 10.3H8.9l-.2-2.3H12V5.7H6.4l.6 6.8H12v-2.2zm0 5.9l-2.4-.7-.2-1.8H7.2l.3 3.5 4.5 1.3v-2.3zm0-5.9v2.2h2.7l-.3 2.9-2.4.7v2.3l4.5-1.3.6-6.8H12zm0-4.6V8h5.3l.2-2.3H12z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#1572B6"
            d="M3.2 2l1.6 17.9L12 22l7.2-2.1L20.8 2H3.2z"
          />
          <path
            fill="#33A9DC"
            d="M12 20.4l5.8-1.6 1.4-15.4H12v17z"
          />
          <path
            fill="#FFFFFF"
            d="M12 10.2H7.9l.2 2.2H12v-2.2zm0-4.5H7.1l.2 2.1H12V5.7zm0 10.4l-2.2-.6-.1-1.5H7.6l.3 3.1 4.1 1.2v-2.2zm2.7-5.9l-.3 3.1-2.4.6v2.2l4.1-1.2.6-6.9H12v2.2h2.7zm.2-4.5H12v2.1h4.9l.2-2.1h-2.2z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
          <path
            fill="#191B1F"
            d="M11.6 17.1c0 1.4-.8 2.2-2.1 2.2-1.1 0-1.9-.6-2.3-1.4l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1v-5.3h1.3v5.6zm5.7-.1c0 1.5-1 2.3-2.5 2.3-1.3 0-2.2-.7-2.6-1.6l1.3-.8c.3.5.7.9 1.3.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.2 1.3l-1.2.8c-.2-.4-.5-.6-1-.6-.5 0-.8.3-.8.6 0 .4.3.6 1 .9l.4.2c1.2.5 1.9 1.1 1.9 2.3z"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.4 12.4H9.2v6.1H7.5v-6.1H5.3V11h6.1v1.4zm6.8 4.1c0 1.4-1.1 2.2-2.7 2.2-1.2 0-2.2-.4-2.8-1.1v-1.7c.7.6 1.6 1.1 2.6 1.1.7 0 1.1-.2 1.1-.7 0-.4-.3-.6-1.2-1-1.2-.5-2-1.1-2-2.3 0-1.3 1-2.2 2.6-2.2 1 0 1.8.2 2.3.6v1.6c-.6-.4-1.3-.7-2.1-.7-.6 0-1 .2-1 .6 0 .4.3.6 1.1.9 1.3.5 2.1 1.1 2.1 2.3z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg
          className={`${className} text-[#087EA4] dark:text-[#61DAFB]`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg
          className={`${className} text-[#06B6D4] dark:text-[#38BDF8]`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg
          className={`${className} text-[#339933] dark:text-[#68C25B]`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M12 8.2v7.6M8.7 10.1l3.3-1.9 3.3 1.9" strokeLinecap="round" />
        </svg>
      );

    case 'express':
      return (
        <svg
          className={`${className} text-[#171717] dark:text-[#FFFFFF]`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 8.5h6.2M3.5 12h4.8M3.5 15.5h6.2" />
          <path d="M12.5 8.5l7.5 7M20 8.5l-7.5 7" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="fill-[#47A248] dark:fill-[#00ED64]"
            d="M12 2.2c-.3.5-5.6 5.6-5.6 11.4 0 3.7 2.2 6.4 4.8 7.5v1.5h1.6v-1.5c2.6-1.1 4.8-3.8 4.8-7.5 0-5.8-5.3-10.9-5.6-11.4z"
          />
          <path
            className="fill-[#13AA52] dark:fill-[#00B84D]"
            d="M12 2.2v18.9h.8v-1.5c2.6-1.1 4.8-3.8 4.8-7.5 0-5.8-5.3-10.9-5.6-11.4z"
          />
          <path
            className="fill-[#B8E9B8] dark:fill-[#C6FFD8]"
            d="M11.6 18.8V7.2c.1-.2.3-.3.4-.3v12.1c-.1 0-.3-.1-.4-.2z"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse
            cx="12"
            cy="6"
            rx="7.5"
            ry="2.8"
            className="stroke-[#00758F] dark:stroke-[#4DB6CC]"
            fill="#00758F"
            fillOpacity="0.16"
          />
          <path
            d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6"
            className="stroke-[#00758F] dark:stroke-[#4DB6CC]"
          />
          <path
            d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6"
            stroke="#F29111"
          />
        </svg>
      );

    case 'git':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.2l-8.6-8.6a1.15 1.15 0 00-1.6 0L2.6 11.2a1.15 1.15 0 000 1.6l8.6 8.6a1.15 1.15 0 001.6 0l8.6-8.6a1.15 1.15 0 000-1.6z"
          />
          <path
            fill="#FFFFFF"
            d="M9.4 4.4l2.2 2.2a1.4 1.4 0 011.8 1.8l2.1 2.1a1.4 1.4 0 11-.8.8l-2-2v5.2a1.4 1.4 0 11-1.1-.1V9.1a1.4 1.4 0 01-.7-1.8L8.6 5.1l.8-.7z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg
          className={`${className} text-[#171717] dark:text-[#FFFFFF]`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 4.33 2.81 8 6.7 9.3.49.09.67-.21.67-.47 0-.23-.01-.85-.01-1.67-2.73.59-3.3-1.31-3.3-1.31-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.5 2.29 1.07 2.85.81.09-.63.34-1.07.62-1.31-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.7 1.01a9.35 9.35 0 014.92 0c1.87-1.27 2.69-1.01 2.69-1.01.54 1.35.2 2.35.1 2.6.63.69 1.01 1.57 1.01 2.64 0 3.77-2.29 4.6-4.48 4.84.35.3.66.9.66 1.81 0 1.31-.01 2.36-.01 2.68 0 .26.18.57.68.47A9.8 9.8 0 0021.8 12c0-5.41-4.39-9.8-9.8-9.8z"
          />
        </svg>
      );

    case 'linkedin':
      return (
        <svg
          className={`${className} text-[#0A66C2] dark:text-[#4EA1F3]`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.5 3h-15A1.5 1.5 0 003 4.5v15A1.5 1.5 0 004.5 21h15a1.5 1.5 0 001.5-1.5v-15A1.5 1.5 0 0019.5 3zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.58a1.55 1.55 0 110-3.1 1.55 1.55 0 010 3.1zm11.34 9.76h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.67V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72z" />
        </svg>
      );

    case 'gmail':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M3.2 7.2v9.8c0 .9.7 1.6 1.6 1.6H7V11.2L3.2 8.3V7.2z"
          />
          <path
            fill="#34A853"
            d="M17 18.6h2.2c.9 0 1.6-.7 1.6-1.6V7.2l-3.8 2.9v8.5z"
          />
          <path
            fill="#FBBC05"
            d="M17 6.8V11l3.8-2.9V7c0-1.3-1.5-2.1-2.6-1.3L17 6.8z"
          />
          <path
            fill="#EA4335"
            d="M7 11.2V6.8l5 3.8 5-3.8v4.4l-5 3.8-5-3.8z"
          />
          <path
            fill="#C5221F"
            d="M3.2 7v1.3L7 11.2V6.8L5.8 5.7C4.7 4.9 3.2 5.7 3.2 7z"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.5 2.3L9.4 9.7 4.7 6.1 3 7v10l1.7.9 4.7-3.6 8.1 7.4 3.5-1.7V4l-3.5-1.7z"
          />
          <path
            fill="#1F9CF0"
            d="M17.5 2.3v19.4l3.5-1.7V4l-3.5-1.7z"
          />
          <path
            fill="#FFFFFF"
            fillOpacity="0.92"
            d="M17.5 7.6L12.4 12l5.1 4.4v-1.9L14.5 12l3-2.5V7.6z"
          />
          <path
            fill="#0065A9"
            d="M5 14.2V9.8l2.8 2.2L5 14.2z"
          />
        </svg>
      );
  }
}
