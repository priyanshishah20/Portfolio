import React, { useCallback } from 'react'
import DarkModeToggle from './DarkModeToggle'
import useScrollSpy from '../hooks/useScrollSpy'

const Header = () => {
  const activeSection = useScrollSpy();

  const linkClass = useCallback(
    (id) =>
      `text-[11px] font-bold uppercase tracking-widest transition-colors ${activeSection === id
        ? "text-primary"
        : "text-slate-custom hover:text-primary"
      }`,
    [activeSection]
  );

  return (
    <>
      <header className="sticky top-0 z-20 bg-bg-light dark:bg-charcoal backdrop-blur-md border-b border-slate-200/60 dark:border-white/10 w-full">
        <div className="flex items-center justify-between px-6 py-5 lg:px-24 max-w-360 mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <img src={`/3d.webp`} className='size-7' alt="logo" loading="eager" />
            <span className="text-xs sm:text-base font-bold tracking-tighter uppercase dark:text-white">priyanshi Shah</span>
          </div>
          <nav className="hidden md:flex items-center gap-10" aria-label="Navigation">
            <a className={linkClass("hero")}
              href="#hero">Home</a>
            <a className={linkClass("skills")}
              href="#skills">Skills</a>
            <a className={linkClass("experience")}
              href="#experience">Experience</a>
            <a className={linkClass("projects")}
              href="#projects">Projects</a>
            <a className={linkClass("contact")}
              href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-6">
            <DarkModeToggle />
            <a className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white dark:text-black text-[10px] font-bold dark:font-black uppercase tracking-widest hover:brightness-105 transition-all amber-shadow dark:shadow-none"
              href="/Priyanshi_Shah_CV.pdf" download aria-label="Download Resume">
              <span className="material-symbols-outlined text-sm">download</span>
              Resume
            </a>

          </div>
        </div>
      </header>
    </>
  )
}

export default Header