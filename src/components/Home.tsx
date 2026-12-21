import {ArrowRight} from 'lucide-react';
import {PROFILE, type SectionId} from '../data/profile';
import {SocialLinks} from './SocialLinks';

interface HomeProps {
  onNavigate: (id: SectionId) => void;
}

export function Home({onNavigate}: HomeProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-surface relative border-b border-[#D5D5D5] bg-[#EAEAEA] transition-colors duration-300 dark:border-[#303030] dark:bg-[#090909]"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-6 py-16 md:px-10 md:py-24 lg:min-h-[calc(100svh-4.5rem)] lg:py-28">
        <div className="max-w-4xl">
          <div className="mask-clip mb-5">
            <p className="hero-line font-display text-[12px] font-semibold tracking-[0.26em] text-[#111111] uppercase transition-colors duration-300 dark:text-[#EAEAEA]">
              {PROFILE.eyebrow}
            </p>
          </div>

          <div className="mask-clip">
            <h1
              id="hero-heading"
              className="hero-line-delay-1 font-display text-[clamp(2.55rem,6.1vw,4.6rem)] leading-[1.04] font-bold tracking-[-0.035em] transition-colors duration-300"
            >
              <span className="text-[#171717] dark:text-[#FFFFFF]">Arsalan</span>{' '}
              <span className="text-[#111111] dark:text-[#EAEAEA]">Kais</span>
            </h1>
          </div>

          <div className="mask-clip mt-3 md:mt-4">
            <p className="hero-line-delay-2 font-display text-[clamp(1.2rem,2.4vw,1.75rem)] leading-[1.25] font-semibold tracking-[-0.02em] text-[#666666] transition-colors duration-300 dark:text-[#A3A3A3]">
              {PROFILE.role}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hero-rule my-8 h-[1.5px] w-16 bg-[#111111] transition-colors duration-300 md:my-9 dark:bg-[#EAEAEA]"
          />

          <p className="hero-fade-1 max-w-[60ch] text-[16px] leading-[1.78] text-[#666666] transition-colors duration-300 md:text-[18px] dark:text-[#A3A3A3]">
            {PROFILE.heroIntro}
          </p>

          <div className="hero-fade-2 mt-9 flex flex-wrap items-center gap-4 md:mt-11">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="group inline-flex min-h-[50px] items-center gap-3 rounded-[5px] bg-[#111111] px-7 py-3.5 text-[14px] font-medium tracking-[0.005em] text-[#FFFFFF] shadow-[0_12px_28px_-12px_rgba(17,17,17,0.55)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:bg-[#292929] active:translate-y-0 active:scale-[0.98] dark:bg-[#EAEAEA] dark:text-[#090909] dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] dark:hover:bg-[#FFFFFF]"
            >
              <span>Contact Me</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#skills"
              onClick={(e) => handleLinkClick(e, 'skills')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-[5px] border border-[#D5D5D5] bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-medium tracking-[0.005em] text-[#171717] shadow-[0_10px_26px_-14px_rgba(17,17,17,0.14)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-[#111111] hover:text-[#111111] active:translate-y-0 active:scale-[0.98] dark:border-[#303030] dark:bg-[#1E1E1E] dark:text-[#FFFFFF] dark:shadow-[0_12px_28px_-16px_rgba(0,0,0,0.42)] dark:hover:border-[#EAEAEA] dark:hover:text-[#EAEAEA]"
            >
              <span>Explore Skills</span>
            </a>
          </div>

          <div className="hero-fade-3 mt-8 flex items-center gap-4 border-t border-[#D5D5D5]/80 pt-7 md:mt-10 md:pt-8 dark:border-[#303030]/80">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#666666] uppercase transition-colors duration-300 dark:text-[#A3A3A3]">
              Connect
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#A3A3A3]/70 dark:bg-[#666666]/60"
            />
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
