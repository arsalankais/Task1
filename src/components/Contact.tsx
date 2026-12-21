import {useState, type CSSProperties} from 'react';
import {ArrowUpRight, Check, Copy, Mail, User} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {TechIcon} from './TechIcons';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#EAEAEA] transition-colors duration-300 dark:bg-[#090909]"
    >
      <div className="section-reveal mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left editorial intro column */}
          <div
            className="stagger-item lg:sticky lg:top-28 lg:col-span-5"
            style={{'--delay': '0ms'} as CSSProperties}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-display text-[12px] font-semibold tracking-[0.16em] tabular-nums text-[#111111] transition-colors duration-300 dark:text-[#EAEAEA]">
                03
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#A3A3A3]/80 dark:bg-[#666666]/70"
              />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
                Contact
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.25rem,4.4vw,3.15rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#171717] transition-colors duration-300 dark:text-[#FFFFFF]"
            >
              {PROFILE.contactHeading}
              <span className="text-[#111111] dark:text-[#EAEAEA]">.</span>
            </h2>

            <p className="mt-5 max-w-[38ch] text-[16px] leading-[1.78] text-[#666666] transition-colors duration-300 md:text-[17px] dark:text-[#A3A3A3]">
              {PROFILE.contactSubheading}
            </p>

            <div className="mt-8">
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Compose an email to ${PROFILE.email} in Gmail (opens in a new tab)`}
                title={`Send email to ${PROFILE.email} via Gmail`}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-[6px] bg-[#111111] px-6 py-3 text-[14px] font-medium tracking-[0.005em] text-[#FFFFFF] shadow-[0_12px_28px_-12px_rgba(17,17,17,0.52)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:bg-[#292929] active:translate-y-0 active:scale-[0.98] dark:bg-[#EAEAEA] dark:text-[#090909] dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.48)] dark:hover:bg-[#FFFFFF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right elevated tactile contact cards */}
          <dl className="flex flex-col gap-3.5 lg:col-span-7">
            {/* Name Card */}
            <div
              className="stagger-item flex items-center justify-between gap-4 rounded-[10px] border border-[#D5D5D5] bg-[#FFFFFF] p-4 shadow-[0_10px_28px_-16px_rgba(17,17,17,0.1)] transition-all duration-300 sm:p-5 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)]"
              style={{'--delay': '90ms'} as CSSProperties}
            >
              <div className="flex min-w-0 items-center gap-4">
                <dt className="sr-only">Name</dt>
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[#D5D5D5] bg-[#F2F2F2] text-[#111111] transition-colors duration-300 dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA]"
                >
                  <User className="h-5 w-5" />
                </span>
                <dd className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
                    Name
                  </p>
                  <p className="font-display mt-0.5 text-[18px] font-bold tracking-[-0.02em] sm:text-[19px]">
                    <span className="text-[#171717] dark:text-[#FFFFFF]">
                      Arsalan
                    </span>{' '}
                    <span className="text-[#111111] dark:text-[#EAEAEA]">
                      Kais
                    </span>
                  </p>
                </dd>
              </div>
            </div>

            {/* Email Card (icon and address both clickable) */}
            <div
              className="stagger-item group flex flex-col gap-3 rounded-[10px] border border-[#D5D5D5] bg-[#FFFFFF] p-4 shadow-[0_10px_28px_-16px_rgba(17,17,17,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111111]/55 hover:shadow-[0_16px_34px_-18px_rgba(17,17,17,0.22)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/60"
              style={{'--delay': '160ms'} as CSSProperties}
            >
              <div className="flex min-w-0 items-center gap-4">
                <dt className="sr-only">Email</dt>
                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Compose an email to ${PROFILE.email} in Gmail (opens in a new tab)`}
                  title={`Open Gmail compose for ${PROFILE.email}`}
                  data-tooltip="Open Gmail"
                  className="social-tooltip flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[#EA4335]/20 bg-[#EA4335]/10 transition-all duration-250 ease-out hover:scale-105 hover:bg-[#EA4335]/16 active:scale-95 dark:border-[#EA4335]/30 dark:bg-[#EA4335]/18 dark:hover:bg-[#EA4335]/26"
                >
                  <TechIcon name="gmail" className="h-[22px] w-[22px]" />
                </a>
                <dd className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
                    Email
                  </p>
                  <a
                    href={PROFILE.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Compose an email to ${PROFILE.email} in Gmail (opens in a new tab)`}
                    title={`Open Gmail compose for ${PROFILE.email}`}
                    className="font-display mt-0.5 inline-block max-w-full text-[15px] font-semibold tracking-[-0.01em] break-all text-[#171717] transition-colors duration-200 hover:text-[#111111] sm:text-[17px] sm:break-normal dark:text-[#FFFFFF] dark:hover:text-[#EAEAEA]"
                  >
                    <span className="link-underline">{PROFILE.email}</span>
                  </a>
                </dd>
              </div>
              <div className="flex shrink-0 items-center gap-2 pl-16 sm:pl-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : `Copy ${PROFILE.email}`}
                  title={copied ? 'Copied!' : 'Copy email address'}
                  data-tooltip={copied ? 'Copied!' : 'Copy Email'}
                  className="social-tooltip inline-flex h-9 items-center justify-center gap-1.5 rounded-[6px] border border-[#D5D5D5] bg-[#F2F2F2] px-3 text-[12px] font-medium text-[#111111] transition-all duration-200 ease-out hover:border-[#111111] hover:text-[#171717] active:scale-95 sm:w-9 sm:px-0 dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA] dark:hover:border-[#EAEAEA] dark:hover:text-[#FFFFFF]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#16A34A] dark:text-[#4ADE80]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span className="sm:hidden">{copied ? 'Copied!' : 'Copy'}</span>
                </button>
                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#D5D5D5] bg-[#F2F2F2] text-[#111111] transition-all duration-250 ease-out group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFFFFF] dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA] dark:group-hover:border-[#EAEAEA] dark:group-hover:bg-[#EAEAEA] dark:group-hover:text-[#171717]"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* GitHub Card (icon and link both clickable) */}
            <div
              className="stagger-item group flex items-center justify-between gap-4 rounded-[10px] border border-[#D5D5D5] bg-[#FFFFFF] p-4 shadow-[0_10px_28px_-16px_rgba(17,17,17,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111111]/55 hover:shadow-[0_16px_34px_-18px_rgba(17,17,17,0.22)] sm:p-5 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/60"
              style={{'--delay': '230ms'} as CSSProperties}
            >
              <div className="flex min-w-0 items-center gap-4">
                <dt className="sr-only">GitHub</dt>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Arsalan Kais GitHub profile in a new tab"
                  title="Open GitHub profile (new tab)"
                  data-tooltip="Open GitHub"
                  className="social-tooltip flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[#D5D5D5] bg-[#F2F2F2] transition-all duration-250 ease-out hover:scale-105 hover:border-[#111111]/50 active:scale-95 dark:border-[#303030] dark:bg-[#141414] dark:hover:border-[#EAEAEA]/55"
                >
                  <TechIcon name="github" className="h-[22px] w-[22px]" />
                </a>
                <dd className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
                    GitHub
                  </p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Arsalan Kais GitHub profile in a new tab"
                    title="Open GitHub profile (new tab)"
                    className="font-display mt-0.5 inline-block max-w-full text-[15px] font-semibold tracking-[-0.01em] break-all text-[#171717] transition-colors duration-200 hover:text-[#111111] sm:text-[17px] sm:break-normal dark:text-[#FFFFFF] dark:hover:text-[#EAEAEA]"
                  >
                    <span className="link-underline">My GitHub Account</span>
                  </a>
                </dd>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#D5D5D5] bg-[#F2F2F2] text-[#111111] transition-all duration-250 ease-out group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFFFFF] dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA] dark:group-hover:border-[#EAEAEA] dark:group-hover:bg-[#EAEAEA] dark:group-hover:text-[#171717]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* LinkedIn Card (icon and link both clickable) */}
            <div
              className="stagger-item group flex items-center justify-between gap-4 rounded-[10px] border border-[#D5D5D5] bg-[#FFFFFF] p-4 shadow-[0_10px_28px_-16px_rgba(17,17,17,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111111]/55 hover:shadow-[0_16px_34px_-18px_rgba(17,17,17,0.22)] sm:p-5 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)] dark:hover:border-[#EAEAEA]/60"
              style={{'--delay': '300ms'} as CSSProperties}
            >
              <div className="flex min-w-0 items-center gap-4">
                <dt className="sr-only">LinkedIn</dt>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Arsalan Kais LinkedIn profile in a new tab"
                  title="Open LinkedIn profile (new tab)"
                  data-tooltip="Open LinkedIn"
                  className="social-tooltip flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[#0A66C2]/22 bg-[#0A66C2]/10 transition-all duration-250 ease-out hover:scale-105 hover:bg-[#0A66C2]/18 active:scale-95 dark:border-[#3B92E8]/32 dark:bg-[#0A66C2]/22 dark:hover:bg-[#0A66C2]/32"
                >
                  <TechIcon name="linkedin" className="h-[22px] w-[22px]" />
                </a>
                <dd className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Arsalan Kais LinkedIn profile in a new tab"
                    title="Open LinkedIn profile (new tab)"
                    className="font-display mt-0.5 inline-block max-w-full text-[14.5px] font-semibold tracking-[-0.01em] break-words text-[#171717] transition-colors duration-200 hover:text-[#111111] sm:text-[17px] sm:break-normal dark:text-[#FFFFFF] dark:hover:text-[#EAEAEA]"
                  >
                    <span className="link-underline">My LinkedIn Account</span>
                  </a>
                </dd>
              </div>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#D5D5D5] bg-[#F2F2F2] text-[#111111] transition-all duration-250 ease-out group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFFFFF] dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA] dark:group-hover:border-[#EAEAEA] dark:group-hover:bg-[#EAEAEA] dark:group-hover:text-[#171717]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
