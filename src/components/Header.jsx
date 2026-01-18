import React from 'react'

const Header = () => {
  return (
    <>
      <header className="sticky top-0 z-100 bg-bg-light/80 backdrop-blur-md border-b border-slate-200/60 w-full">
        <div className="flex items-center justify-between px-6 py-5 lg:px-24 max-w-360 mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <img src={`../../public/3d.png`} className='size-7' />
            <span className="text-base font-bold tracking-tighter uppercase">priyanshi Shah</span>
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
            <button
              className="flex items-center justify-center p-2 text-slate-custom hover:text-primary transition-colors">
              <span className="material-symbols-outlined">dark_mode</span>
            </button>
            <a className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-105 transition-all amber-shadow"
              href="#">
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