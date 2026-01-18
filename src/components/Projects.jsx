import React from 'react'

const Projects = () => {
  return (
    <>
    <section className="w-full bg-slate-50 py-20 border-y border-slate-200/60" id="projects">
                <div className="max-w-360 mx-auto px-6 lg:px-24">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <span
                                className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Portfolio
                                Showcase</span>
                            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-charcoal">Recent Works</h2>
                        </div>
                        <p className="text-slate-custom font-medium max-w-md leading-relaxed">
                            A selection of recent works focusing on financial technology, healthcare AI, and high-end
                            e-commerce solutions.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div
                            className="group bg-white border border-slate-100 rounded-sm overflow-hidden hover:border-primary/20 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
                            <div className="relative aspect-video overflow-hidden">
                                <img alt="Gold Standard Fintech"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVFAzYVVwdxdZcIpykgqBQL3HfFfUv-wRbXVR8zv483X-mQ1CLeYyupYz8LKPV576n1f67p-tYpcHEn-XKJAorf2xXmWw5HWOhrhyptTN7mbzmB_DEnmDyvyPiBIvhZASY0ga2eRMBygjJuHEQoZQHUzqZCh7I0aE4dPP1Bce4udHBCTtSdyLqadrAFVOdlFQqIyluXA6a3IZ_FqlgB59ofNNF---z3SN2n2PI6RtWggWkalwUjJXIWPNcsGKDUnOL6Pf_q2kMvU0" />
                                <div
                                    className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white text-[10px] font-bold uppercase tracking-widest">Hover for
                                        details</span>
                                </div>
                            </div>
                            <div className="p-8 grow flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-black group-hover:text-primary transition-colors">Gold
                                        Standard Fintech</h3>
                                    <div className="flex gap-2">
                                        <span className="material-symbols-outlined text-slate-300 text-lg">code</span>
                                        <span className="material-symbols-outlined text-slate-300 text-lg">database</span>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-custom mb-8 line-clamp-1 leading-relaxed">Secure asset
                                    management platform with real-time analytics.</p>
                                <div className="mt-auto">
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <a className="flex items-center justify-center gap-2 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest amber-shadow hover:brightness-105 transition-all"
                                            href="#">
                                            Live Site
                                        </a>
                                        <a className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-charcoal text-[10px] font-black uppercase tracking-widest hover:border-charcoal transition-all shadow-sm"
                                            href="#">
                                            <span className="material-symbols-outlined text-[14px]">terminal</span> View
                                            Code
                                        </a>
                                    </div>
                                    <a className="flex items-center justify-center w-full py-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors bg-slate-50 rounded-sm border border-transparent hover:border-primary/20"
                                        href="#project-modal-1">
                                        Details <span
                                            className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div
                            className="group bg-white border border-slate-100 rounded-sm overflow-hidden hover:border-primary/20 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
                            <div className="relative aspect-video overflow-hidden">
                                <img alt="Amber Health AI"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD78KGMFMJQNUYX-10xx7gGd_b81cAD04eXPesNeigQ32pBBG_fICKWKAI0zs-MWtfj0Tk1dl8BywiN8IjVZlTzKor53nvDH9vvGwV3q5Sctw8zw8GlF0Zzi8r14FtvzEv9enMTuu2An4CuTYavqhBXjdszlN50zwrpTXU8FEm6Z7hG8Ke5-48KLZDOtW61vv8e62HiS_epU0kf8z-79xX8cngLo5hMEAI18JLuaCo8py0yjBzMJSnnqvbR0tqcZCDvcBCF5KqmyOE" />
                            </div>
                            <div className="p-8 grow flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-black group-hover:text-primary transition-colors">Amber
                                        Health AI</h3>
                                    <div className="flex gap-2">
                                        <span className="material-symbols-outlined text-slate-300 text-lg">psychology</span>
                                        <span className="material-symbols-outlined text-slate-300 text-lg">monitoring</span>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-custom mb-8 line-clamp-1 leading-relaxed">Diagnostic
                                    interface leveraging machine learning for care.</p>
                                <div className="mt-auto">
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <a className="flex items-center justify-center gap-2 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest amber-shadow hover:brightness-105 transition-all"
                                            href="#">
                                            Live Site
                                        </a>
                                        <a className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-charcoal text-[10px] font-black uppercase tracking-widest hover:border-charcoal transition-all shadow-sm"
                                            href="#">
                                            <span className="material-symbols-outlined text-[14px]">terminal</span> View
                                            Code
                                        </a>
                                    </div>
                                    <a className="flex items-center justify-center w-full py-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors bg-slate-50 rounded-sm border border-transparent hover:border-primary/20"
                                        href="#project-modal-1">
                                        Details <span
                                            className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div
                            className="group bg-white border border-slate-100 rounded-sm overflow-hidden hover:border-primary/20 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
                            <div className="relative aspect-video overflow-hidden">
                                <img alt="EcoLuxury Store"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1zaWeMGvqzmSVNhYkJyhnui6VNLX6ZFpqTaywgXD452LcL2LDSy9y8T-sYw5my10P9diTMi49BlI5UxwamK9N-p1BBB0-vThoZhXr0Heo5Z22fdkqorvz8X-yXHtdlUxwdzUWkIJEC-q8DVQtd5MDHsmpeyZa2qRJfDb6qGY88VApz0qd7cZJ47VE4psHgBj4UUkb5Q8jvb1FxkbuQ9xW21O4gfKl769TS2IevFRl3bqGyU3uFCU_MSc-k76mZPQBHmA2nMQG_sY" />
                            </div>
                            <div className="p-8 grow flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-black group-hover:text-primary transition-colors">EcoLuxury
                                        Store</h3>
                                    <div className="flex gap-2">
                                        <span
                                            className="material-symbols-outlined text-slate-300 text-lg">shopping_cart</span>
                                        <span className="material-symbols-outlined text-slate-300 text-lg">bolt</span>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-custom mb-8 line-clamp-1 leading-relaxed">Headless
                                    storefront for sustainable luxury brands.</p>
                                <div className="mt-auto">
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <a className="flex items-center justify-center gap-2 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest amber-shadow hover:brightness-105 transition-all"
                                            href="#">
                                            Live Site
                                        </a>
                                        <a className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-charcoal text-[10px] font-black uppercase tracking-widest hover:border-charcoal transition-all shadow-sm"
                                            href="#">
                                            <span className="material-symbols-outlined text-[14px]">terminal</span> View
                                            Code
                                        </a>
                                    </div>
                                    <a className="flex items-center justify-center w-full py-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors bg-slate-50 rounded-sm border border-transparent hover:border-primary/20"
                                        href="#project-modal-1">
                                        Details <span
                                            className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="fixed inset-0 z-200 hidden items-center justify-center p-6 bg-charcoal/90 backdrop-blur-sm transition-all"
                id="project-modal-1">
                <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm relative shadow-2xl">
                    <a className="absolute top-6 right-6 z-10 size-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        href="#projects">
                        <span className="material-symbols-outlined">close</span>
                    </a>
                    <div className="grid lg:grid-cols-2">
                        <div className="h-64 lg:h-full bg-slate-100">
                            <img alt="Hero Project Detail" className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVFAzYVVwdxdZcIpykgqBQL3HfFfUv-wRbXVR8zv483X-mQ1CLeYyupYz8LKPV576n1f67p-tYpcHEn-XKJAorf2xXmWw5HWOhrhyptTN7mbzmB_DEnmDyvyPiBIvhZASY0ga2eRMBygjJuHEQoZQHUzqZCh7I0aE4dPP1Bce4udHBCTtSdyLqadrAFVOdlFQqIyluXA6a3IZ_FqlgB59ofNNF---z3SN2n2PI6RtWggWkalwUjJXIWPNcsGKDUnOL6Pf_q2kMvU0" />
                        </div>
                        <div className="p-8 lg:p-16 flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">Case
                                Study</span>
                            <h2 className="text-4xl font-black text-charcoal mb-6">Gold Standard Fintech</h2>
                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                                        Project Overview</h4>
                                    <p className="text-slate-custom leading-relaxed">
                                        A high-performance asset management platform designed for the modern financial
                                        landscape. This project addressed the critical need for real-time visualization
                                        of complex asset portfolios while maintaining the highest standards of security
                                        and low-latency data synchronization.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                                        Technologies Used</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <span
                                            className="px-4 py-2 bg-primary/5 border border-primary text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">TypeScript</span>
                                        <span
                                            className="px-4 py-2 bg-primary/5 border border-primary text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Next.js</span>
                                        <span
                                            className="px-4 py-2 bg-primary/5 border border-primary text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Redis</span>
                                        <span
                                            className="px-4 py-2 bg-primary/5 border border-primary text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Tailwind
                                            CSS</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-4 pt-6">
                                    <a className="flex-1 min-w-45 h-14 bg-primary text-white text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center amber-shadow hover:brightness-105 transition-all"
                                        href="#">
                                        Live Demo
                                    </a>
                                    <a className="flex-1 min-w-45 h-14 border-2 border-charcoal text-charcoal text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-charcoal hover:text-white transition-all"
                                        href="#">
                                        Github Repo
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </>
  )
}

export default Projects