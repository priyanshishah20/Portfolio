import React from 'react'

const Contact = () => {
  return (
    <>
      <section className="w-full pt-20 pb-10 sm:py-20 bg-charcoal text-white relative" id="contact">
        <div className="max-w-360 mx-auto px-6 lg:px-24">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Let's
                Connect</span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-8 leading-[0.95] lg:max-w-64">Let's Work Together
              </h2>
              <p className="text-slate-400 text-base mb-12 max-w-md leading-relaxed">
                Open to new projects and collaborations. If you have an idea you'd like to bring to life, let's connect.
              </p>
              <div className="space-y-8 mb-0 sm:mb-16">
                <div className="flex items-center gap-6 group">
                  <div
                    className="size-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary border border-white/10 transition-colors">
                    <span className="material-symbols-outlined group-hover:text-charcoal">mail</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Email
                      Address</p>
                    <p className="text-base font-medium">shahpriyanshi1025@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div
                    className="size-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary border border-white/10 transition-colors">
                    <span className="material-symbols-outlined group-hover:text-charcoal">share_location</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Location</p>
                    <p className="text-base font-medium">Mumbai, Maharashtra, India</p>
                  </div>
                </div>
              </div>
              {/* <button
                                className="flex items-center justify-center rounded-sm bg-white text-charcoal py-3 px-8 text-xs font-semibold uppercase hover:bg-primary hover:text-white transition-all">
                                <span className="material-symbols-outlined mr-3 text-[20px]">download</span>
                                Download Resume
                            </button> */}
            </div>
            <div className="bg-white dark:bg-card-bg border dark:border-white/10 p-6 sm:p-8 rounded-sm">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                    <input
                      className="text-sm w-full bg-slate-50 dark:bg-charcoal border-none px-3 py-3 text-charcoal dark:text-white focus:ring-2 focus:ring-primary rounded-sm transition-all"
                      placeholder="Your name" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label
                      className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                    <input
                      className="text-sm w-full bg-slate-50 dark:bg-charcoal border-none px-3 py-3 text-charcoal dark:text-white focus:ring-2 focus:ring-primary rounded-sm transition-all"
                      placeholder="youremail@example.com" type="email" />
                  </div>
                </div>
                {/* <div className="space-y-2">
                  <label
                    className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Project Type</label>
                  <select
                    className="w-full bg-slate-50 dark:bg-charcoal border-none px-3 py-3 text-charcoal dark:text-white focus:ring-2 focus:ring-primary rounded-sm transition-all">
                    <option>Web Development</option>
                    <option>UI/UX Design</option>
                    <option>SaaS Platform</option>
                    <option>Consultancy</option>
                  </select>
                </div> */}
                <div className="space-y-2">
                  <label
                    className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Subject</label>
                  <input
                      className="text-sm w-full bg-slate-50 dark:bg-charcoal border-none px-3 py-3 text-charcoal dark:text-white focus:ring-2 focus:ring-primary rounded-sm transition-all"
                      placeholder="What is this regarding?" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message</label>
                  <textarea
                    className="text-sm w-full bg-slate-50 dark:bg-charcoal border-none px-3 py-3 text-charcoal dark:text-white focus:ring-2 focus:ring-primary rounded-sm transition-all"
                    placeholder="Hey there! Lets connect" rows="4"></textarea>
                </div>
                <button
                  className="w-full py-4 bg-primary text-white dark:text-charcoal dark:hover:brightness-110 dark:hover:shadow-none text-xs font-bold dark:font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
                  type="submit">Send Proposal</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact