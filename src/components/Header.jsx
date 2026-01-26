import React from 'react'
import DarkModeToggle from './DarkModeToggle'

const Header = () => {
  
  return (
    <>
      <header className="sticky top-0 z-1000 bg-bg-light/80 dark:bg-charcoal backdrop-blur-md border-b border-slate-200/60 dark:border-white/10 w-full">
        <div className="flex items-center justify-between px-6 py-5 lg:px-24 max-w-360 mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <img src={`../../3d.png`} className='size-7' />
            <span className="text-base font-bold tracking-tighter uppercase dark:text-white">priyanshi Shah</span>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <a className="text-[11px] font-bold uppercase tracking-widest text-slate-custom hover:text-primary transition-colors"
              href="#hero">Home</a>
            <a className="text-[11px] font-bold uppercase tracking-widest text-slate-custom hover:text-primary transition-colors"
              href="#skills">Skills</a>
            <a className="text-[11px] font-bold uppercase tracking-widest text-slate-custom hover:text-primary transition-colors"
              href="#experience">Experience</a>
            <a className="text-[11px] font-bold uppercase tracking-widest text-slate-custom hover:text-primary transition-colors"
              href="#projects">Projects</a>
            <a className="text-[11px] font-bold uppercase tracking-widest text-slate-custom hover:text-primary transition-colors"
              href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-6">
            <DarkModeToggle />
            <a className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white dark:text-black text-[10px] font-bold dark:font-black uppercase tracking-widest hover:brightness-105 transition-all amber-shadow dark:shadow-none"
              href="../../public/Priyanshi_Shah_CV.pdf" download>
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