import React from 'react'

const Hero = () => {
  return (
    <>
      <section
        className="flex flex-col items-center justify-center w-full max-w-360 mx-auto px-6 lg:px-24 py-16"
        id="hero">
        <div className="grid lg:grid-cols-12 gap-16 items-center w-full">
          <div className="items-center lg:items-start lg:col-span-7 flex flex-col gap-10">
            <div className="items-center lg:items-start flex flex-col gap-5">
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-amber-100 shadow-sm w-fit dark:bg-white/5 dark:border-white/10">
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span
                  className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-primary">Available for hire</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-[96px] font-bold leading-[0.95] tracking-tight text-charcoal dark:text-white">
                Crafting <br />
                <span className="text-primary italic">premium</span> <br />
                solutions.
              </h1>
              <p className="text-sm lg:text-base text-slate-custom max-w-xs sm:max-w-sm lg:max-w-lg font-medium leading-relaxed">
                Frontend developer and designer dedicated to building high-performance, visually
                stunning digital products.
              </p>
            </div>
            <div className="justify-center flex flex-wrap gap-5">
              <a className="flex items-center justify-center rounded-sm bg-primary py-3 px-8 text-white dark:text-charcoal text-xs font-semibold dark:font-black uppercase tracking-[0.1em] amber-shadow dark:shadow-none dark:hover:brightness-110 hover:shadow-[0_25px_60px_rgba(245,158,11,0.4)] hover:-translate-y-1 transition-all active:scale-95"
                href="#projects">
                View Projects
              </a>
              <button
                className="flex items-center justify-center rounded-sm bg-white border-2 border-charcoal/5 py-3 px-8 text-charcoal text-xs font-semibold dark:font-black uppercase tracking-[0.1em] hover:bg-white hover:border-charcoal/20 transition-all dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:border-white/10">
                <span className="material-symbols-outlined mr-3 text-[20px]">description</span>
                View Portfolio
              </button>
            </div>
            <div className="flex flex-col gap-5 pt-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-slate-400">Core
                Stack</span>
              <div className="flex flex-wrap gap-8 items-center">
                <div className="flex items-center gap-2.5 group cursor-default">
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">code</span>
                  <span className="text-sm font-black uppercase dark:text-white">React.JS</span>
                </div>
                <div className="flex items-center gap-2.5 group cursor-default">
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">category</span>
                  <span className="text-sm font-black uppercase dark:text-white">Javascript</span>
                </div>
                {/* <div className="flex items-center gap-2.5 group cursor-default">
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">database</span>
                  <span className="text-sm font-black tracking-tight uppercase">PostgreSQL</span>
                </div> */}
                <div className="flex items-center gap-2.5 group cursor-default">
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">palette</span>
                  <span className="text-sm font-black uppercase dark:text-white">Figma</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 w-full">
            <div className="grid grid-cols-2 gap-5">
              <div
                className="bg-white dark:bg-card-bg dark:border-white/5 p-8 sm:p-10 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] rounded-sm">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                  Experience</p>
                <p className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white">04<span
                  className="text-primary font-bold">.</span></p>
                <p className="text-xs font-bold text-slate-custom mt-2 uppercase tracking-wide">Years
                  Proficient</p>
              </div>
              <div
                className="bg-white dark:bg-card-bg dark:border-white/5 p-8 sm:p-10 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] rounded-sm">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Success
                </p>
                <p className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white">10<span
                  className="text-primary font-bold">+</span></p>
                <p className="text-xs font-bold text-slate-custom mt-2 uppercase tracking-wide">Client
                  Projects</p>
              </div>
              <div
                className="col-span-2 bg-charcoal dark:bg-primary p-10 rounded-sm text-white flex items-center justify-between shadow-2xl">
                <div>
                  <p className="text-[11px] font-bold text-slate-400 dark:text-charcoal/60 uppercase tracking-[0.2em] mb-4">
                    Operational Base</p>
                  <p className="text-3xl font-black dark:text-charcoal tracking-tight">Amsterdam, NL</p>
                  <p className="text-xs text-primary dark:text-charcoal/80 font-bold mt-2 uppercase tracking-widest">Global
                    Availability</p>
                </div>
                <div
                  className="size-24 bg-center bg-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-500 border-2 border-white/10"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCbswp1h20yVRJ_ftrprt4ZdK0MhIFI1MT7lHjGSA7yQAlddyzsyxeh7QpQ8qiOtOCLGizqwtgSDZ0IboubhLdrcKsKgiZH9z_dMtwh3fOFEPBZ81Ni_e6J40le9aPHnaMgQ3NIulzrUnDQul4Lsu2EbjjVW_vTuiEwclNltsxcygu1oLm3I3RTmaCQwZFAM5DkhQdh6y6yTOK_fhHVwiEPBhY9omYoLFYYurElpjdapz6QSFfkEnI5ZBB5IMi0NqC5Vy2muB5rLaA")`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero