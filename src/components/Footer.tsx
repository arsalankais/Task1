import {PROFILE} from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#D5D5D5] bg-[#EAEAEA] transition-colors duration-300 dark:border-[#303030] dark:bg-[#090909]">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-9 md:px-10">
        <p className="text-center text-[13px] tracking-[0.01em] text-[#666666] transition-colors duration-300 dark:text-[#A3A3A3]">
          {PROFILE.copyright}
        </p>
      </div>
    </footer>
  );
}
