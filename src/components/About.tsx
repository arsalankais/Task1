import type {CSSProperties} from 'react';
import {GraduationCap} from 'lucide-react';
import {PROFILE} from '../data/profile';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#D5D5D5] bg-[#EAEAEA] transition-colors duration-300 dark:border-[#303030] dark:bg-[#090909]"
    >
      <div className="section-reveal mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className="stagger-item lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
            style={{'--delay': '0ms'} as CSSProperties}
          >
            <p className="font-display mb-3 text-[12px] font-semibold tracking-[0.16em] tabular-nums text-[#111111] transition-colors duration-300 dark:text-[#EAEAEA]">
              01
            </p>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.125rem,4.2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#171717] transition-colors duration-300 dark:text-[#FFFFFF]"
            >
              {PROFILE.aboutHeading}
            </h2>
            <div
              aria-hidden="true"
              className="mt-5 h-[1.5px] w-12 bg-[#A3A3A3] transition-colors duration-300 dark:bg-[#666666]"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-[64ch] space-y-5 text-[16px] leading-[1.82] tracking-[-0.005em] text-[#171717]/92 transition-colors duration-300 md:text-[17px] dark:text-[#FFFFFF]/92">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="stagger-item"
                  style={{'--delay': `${80 + index * 70}ms`} as CSSProperties}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="stagger-item mt-10 border-t border-[#D5D5D5] pt-8 transition-colors duration-300 md:mt-12 md:pt-10 dark:border-[#303030]"
              style={{'--delay': '380ms'} as CSSProperties}
            >
              <div className="group flex items-start gap-4 rounded-[8px] border border-[#D5D5D5] bg-[#FFFFFF] p-6 shadow-[0_12px_34px_-16px_rgba(17,17,17,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111111]/55 hover:shadow-[0_16px_38px_-18px_rgba(17,17,17,0.2)] dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_16px_38px_-18px_rgba(0,0,0,0.48)] dark:hover:border-[#EAEAEA]/60">
                <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-[#D5D5D5] bg-[#F2F2F2] text-[#111111] transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-[#111111]/40 dark:border-[#303030] dark:bg-[#090909] dark:text-[#EAEAEA] dark:group-hover:border-[#EAEAEA]/50">
                  <GraduationCap className="h-[22px] w-[22px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#111111] uppercase transition-colors duration-300 dark:text-[#EAEAEA]">
                    Education
                  </p>
                  <p className="font-display mt-1 text-[17.5px] font-semibold tracking-[-0.015em] text-[#171717] transition-colors duration-300 md:text-[18.5px] dark:text-[#FFFFFF]">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[#666666] transition-colors duration-300 dark:text-[#A3A3A3]">
                    {PROFILE.institution}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
