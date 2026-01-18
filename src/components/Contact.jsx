import React from 'react'

const Contact = () => {
  return (
    <>
    <section className="w-full py-20 bg-charcoal text-white relative" id="contact">
                <div className="max-w-360 mx-auto px-6 lg:px-24">
                    <div className="grid lg:grid-cols-2 gap-20">
                        <div>
                            <span className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Let's
                                Connect</span>
                            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-8 leading-[0.95] lg:max-w-64">Let's Work Together
                            </h2>
                            <p className="text-slate-400 text-base mb-12 max-w-md leading-relaxed">
                                Currently accepting new projects and consulting opportunities. Reach out if you have a
                                bold idea waiting to be built.
                            </p>
                            <div className="space-y-8 mb-0 sm:mb-16">
                                <div className="flex items-center gap-6 group">
                                    <div
                                        className="size-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Email
                                            Address</p>
                                        <p className="text-base font-medium">shahpriyanshi1025@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div
                                        className="size-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                                        <span className="material-symbols-outlined">share_location</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Global
                                            HQ</p>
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
                        <div className="bg-white p-6 sm:p-8 rounded-sm">
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label
                                            className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full
                                            Name</label>
                                        <input
                                            className="text-sm w-full bg-slate-50 border-none px-3 py-3 text-charcoal focus:ring-2 focus:ring-primary rounded-sm transition-all"
                                            placeholder="Your name" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label
                                            className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email
                                            Address</label>
                                        <input
                                            className="text-sm w-full bg-slate-50 border-none px-3 py-3 text-charcoal focus:ring-2 focus:ring-primary rounded-sm transition-all"
                                            placeholder="youremail@example.com" type="email" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label
                                        className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Project
                                        Type</label>
                                    <select
                                        className="w-full bg-slate-50 border-none px-3 py-3 text-charcoal focus:ring-2 focus:ring-primary rounded-sm transition-all">
                                        <option>Web Development</option>
                                        <option>UI/UX Design</option>
                                        <option>SaaS Platform</option>
                                        <option>Consultancy</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message</label>
                                    <textarea
                                        className="text-sm w-full bg-slate-50 border-none px-3 py-3 text-charcoal focus:ring-2 focus:ring-primary rounded-sm transition-all"
                                        placeholder="Hey there! Lets connect" rows="4"></textarea>
                                </div>
                                <button
                                    className="w-full py-4 bg-primary text-white text-xs font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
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