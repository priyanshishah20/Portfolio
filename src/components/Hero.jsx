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
              {/* <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-amber-100 shadow-sm w-fit dark:bg-white/5 dark:border-white/10">
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-primary">Available for hire</span>
              </div> */}
              <h1 className="text-[68px] lg:text-[60px] font-bold leading-[1.1] tracking-tight text-charcoal dark:text-white">
                Building <span className="text-primary ">Exceptional</span> <br />
                Digital Experiences.
              </h1>
              {/* <h1 className="text-[68px] lg:text-[90px] font-bold leading-[0.95] tracking-tight text-charcoal dark:text-white">
                Crafting <br />
                <span className="text-primary italic">premium</span> <br />
                solutions.
              </h1> */}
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
              <a className="flex items-center justify-center rounded-sm bg-white border-2 border-charcoal/5 py-3 px-8 text-charcoal text-xs font-semibold dark:font-black uppercase tracking-[0.1em] hover:bg-white hover:border-charcoal/20 transition-all dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:border-white/10"
                href="#projects">
                <span className="material-symbols-outlined mr-3 text-[20px]">email</span>
                Get in Touch
              </a>
            </div>
            {/* <div className="flex flex-col gap-5 pt-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-slate-400">Core Stack</span>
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
                <div className="flex items-center gap-2.5 group cursor-default">
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">palette</span>
                  <span className="text-sm font-black uppercase dark:text-white">Figma</span>
                </div>
              </div>
            </div> */}
          </div>
          <div className="lg:col-span-5 w-full md:w-8/12 lg:w-full mx-auto">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-2xl -rotate-2"></div>
              <div
                className="relative bg-white dark:bg-white/5 dark:border-white/10 border border-slate-200 rounded-sm p-8 shadow-2xl shadow-charcoal/5">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Quick Glance
                  </h2>
                  <span className="material-symbols-outlined text-primary text-2xl">bolt</span>
                </div>
                <div className="space-y-10">
                  <div className="flex items-start gap-6">
                    <div className="text-4xl font-black text-charcoal dark:text-white lining-nums">03<span
                      className="text-primary">+</span></div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-charcoal dark:text-white">Years of
                        Experience</p>
                      <p className="text-xs text-slate-custom mt-1">Delivering robust web solutions across
                        diverse industries.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col gap-2">
                      <div className="size-10 rounded bg-primary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">layers</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-black uppercase tracking-wider text-charcoal dark:text-white mb-3">Key
                        Tech Stack</p>
                      <div className="flex flex-wrap gap-2">
                        <span
                          className="px-2 py-1 bg-primary/10 text-primary border border-primary/10 rounded text-[9px] font-bold uppercase tracking-tighter">React</span>
                        <span
                          className="px-2 py-1 bg-primary/10 text-primary border border-primary/10 rounded text-[9px] font-bold uppercase tracking-tighter">JavaScript</span>
                        <span
                          className="px-2 py-1 bg-primary/10 text-primary border border-primary/10 rounded text-[9px] font-bold uppercase tracking-tighter">Figma</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="size-10 rounded bg-charcoal flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-xl">location_on</span>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-charcoal dark:text-white">Location
                      </p>
                      <p className="text-sm font-medium text-slate-custom mt-1 tracking-tighter">
                        Mumbai, Maharashtra, India</p>
                    </div>
                  </div>
                </div>
                {/* <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
                                <div className="flex -space-x-3">
                                    <div
                                        className="size-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                        <img alt="Client" className="w-full h-full object-cover grayscale"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_e98jtHRObH41o0Ug1fqeurXSjz_M1iIeeqbu9p787P8jtWvbg7TheaCFvv8xwi8E--JQIkhW5kxua0DPRNY6c6WDZ57b78JCVfvJEYSFJV5atM9nIaddcfMIr5YIRAdZbCc71j9d7u6TfhwfhbeBaAY4WPqSrnqRP6YIucKXEasOJHTud4ImP-RWSpd1Tfn8-8He9ccYLtMzo1ggplkvQO3IziN2aWFoh3kLfGu4NcHbD8G2SG9qE5UWOiVddq8kBBJNmLFErTA" />
                                    </div>
                                    <div
                                        className="size-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                        <img alt="Client" className="w-full h-full object-cover grayscale"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuN1m4mvwG0t7uQhhr8mrFKLBFKExRi1ajKmOGX5XZfHcOf58aW21aGb1zyW7-y-n9TVYmXnSKT0CTxBtNTDqXq4jPnzClmqY5s4xSZiU6Rq78onNli8UTJWTZTsfgooqVNsgBv2dyLdbLcWnalkUmwbt47JtcLMKHK9n2F_BRdhgIM6uS2iy9bTgj6JbF0SlYDRYRQU3cmxecOUK_ba7k6to2UTqjBycHUXJIbQdEMyC8zIAFBtPD_ojUhw-5p1bK7woYFUbE8qs" />
                                    </div>
                                    <div
                                        className="size-10 rounded-full border-2 border-white bg-primary flex items-center justify-center text-[10px] font-black text-white">
                                        +50
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Satisfied
                                    Clients</span>
                            </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero