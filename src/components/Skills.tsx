import type {CSSProperties} from 'react';
import {PROFILE, SKILL_CATEGORIES} from '../data/profile';
import {getTechBadgeClasses, TechIcon} from './TechIcons';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#D5D5D5] bg-[#EAEAEA] transition-colors duration-300 dark:border-[#303030] dark:bg-[#090909]"
    >
      <div className="section-reveal mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28 lg:py-32">
        <div className="stagger-item max-w-2xl" style={{'--delay': '0ms'} as CSSProperties}>
          <p className="font-display mb-3 text-[12px] font-semibold tracking-[0.16em] tabular-nums text-[#111111] transition-colors duration-300 dark:text-[#EAEAEA]">
            02
          </p>
          <h2
            id="skills-heading"
            className="font-display text-[clamp(2.125rem,4.2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#171717] transition-colors duration-300 dark:text-[#FFFFFF]"
          >
            {PROFILE.skillsHeading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.72] text-[#666666] transition-colors duration-300 md:text-[17px] dark:text-[#A3A3A3]">
            {PROFILE.skillsSubheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-14 lg:grid-cols-3 lg:gap-7">
          {SKILL_CATEGORIES.map((category, categoryIndex) => {
            const isFrontend = category.id === 'frontend';
            return (
              <article
                key={category.id}
                style={{'--delay': `${90 + categoryIndex * 85}ms`} as CSSProperties}
                className={`stagger-item flex flex-col rounded-[8px] border border-[#D5D5D5] bg-[#FFFFFF] p-7 shadow-[0_12px_34px_-16px_rgba(17,17,17,0.09)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#111111]/55 hover:shadow-[0_18px_40px_-18px_rgba(17,17,17,0.18)] md:p-8 dark:border-[#303030] dark:bg-[#1E1E1E] dark:shadow-[0_16px_38px_-18px_rgba(0,0,0,0.46)] dark:hover:border-[#EAEAEA]/60 ${
                  isFrontend ? 'lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#D5D5D5] pb-4 transition-colors duration-300 dark:border-[#303030]">
                  <h3 className="font-display text-[13px] font-bold tracking-[0.1em] text-[#171717] uppercase transition-colors duration-300 dark:text-[#FFFFFF]">
                    {category.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-display text-[12px] font-semibold tabular-nums text-[#111111] transition-colors duration-300 dark:text-[#EAEAEA]"
                  >
                    {category.index}
                  </span>
                </div>

                <ul
                  className={`mt-5 grid gap-3 ${
                    isFrontend
                      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                      : 'grid-cols-1'
                  }`}
                  aria-label={`${category.title} skills`}
                >
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex min-h-[54px] items-center gap-3 rounded-[6px] px-2.5 py-2 text-[15px] font-medium tracking-[-0.005em] text-[#171717] transition-all duration-200 ease-out hover:bg-[#DCDCDC] dark:text-[#FFFFFF] dark:hover:bg-[#292929]"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] transition-transform duration-250 ease-out group-hover:scale-110 group-hover:-rotate-3 ${getTechBadgeClasses(
                          skill.icon
                        )}`}
                      >
                        <TechIcon name={skill.icon} className="h-[22px] w-[22px]" />
                      </span>
                      <span className="whitespace-nowrap transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
