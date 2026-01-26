import React from 'react'
import experience from '../data/experience'

const Experience = () => {
  return (
    <>
      <section className="w-full py-20 bg-bg-light dark:bg-charcoal" id="experience">
        <div className="max-w-360 mx-auto px-6 lg:px-24">
          <div className="mb-8 lg:mb-16">
            <span className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Professional
              Path</span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-charcoal dark:text-white">Experience &amp; Mastery</h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8">
              <div className="relative flex flex-col gap-y-12">
                {/* <div className="relative space-y-10"> */}
                <div className="absolute left-[23px] top-4 bottom-0 w-0.5 bg-slate-200 dark:bg-white/10"></div>
                {experience.map((item, index) => (
                  <div key={index} className="relative pl-16 sm:pl-20 group">
                    <div
                      className={`text-xs sm:text-sm absolute left-0 top-0 size-10 sm:size-12 bg-white dark:bg-charcoal border-4 rounded-full z-10 flex items-center justify-center font-black shadow-lg
                      ${index === 0 ? 'text-primary border-primary' : 'text-slate-400 group-hover:text-primary group-hover:border-primary transition-colors border-slate-200 dark:border-white/10'} `}>
                      {item.id}</div>
                    {/* <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">{item.timePeriod}</p> */}
                    <div className='flex flex-wrap sm:flex-nowrap gap-2 sm:gap-0 flex-col-reverse sm:flex-row justify-between'>
                      <h3 className="text-lg sm:text-xl font-black mb-1 text-charcoal dark:text-white">{item.companyRole}</h3>
                      <div>
                        <div className="px-3 py-1 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.15em] text-primary rounded-full bg-primary/10 border border-primary/20 shadow-sm w-fit dark:bg-white/5 dark:border-white/10">
                          {item.timePeriod}
                        </div>
                      </div>
                    </div>
                    <p className="text-primary font-bold text-xs sm:text-sm mb-6">{item.companyName}</p>
                    <ul className="space-y-4 text-slate-custom font-medium max-w-xl">
                      {item.work.map((list, index) => (
                        <li key={index} className="flex gap-4">
                          <span
                            className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                          <span className='text-sm font-normal dark:text-slate-custom'>{list}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <div className="bg-charcoal p-10 rounded-sm text-white shadow-2xl dark:bg-card-bg dark:border dark:border-white/5 dark:shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="size-10 bg-primary rounded-lg flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-white dark:text-charcoal font-black text-xl">verified</span>
                    </div>
                    <h3 className="text-lg font-black tracking-tight">Key Metrics</h3>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <p
                        className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                        Projects Delivered</p>
                      <p className="text-2xl font-black">80<span className="text-primary">+</span></p>
                    </div>
                    <div>
                      <p
                        className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                        Code Quality Score</p>
                      <p className="text-2xl font-black">98<span className="text-primary">%</span></p>
                    </div>
                    <div>
                      <p
                        className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                        Lead Time reduction</p>
                      <p className="text-2xl font-black">40<span className="text-primary">%</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Experience