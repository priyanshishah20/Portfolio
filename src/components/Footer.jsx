import React from 'react'

const Footer = () => {
  return (
    <>
        <footer className="w-full px-6 lg:px-24 py-16 bg-charcoal border-t border-white/5 relative">
                <div className="max-w-360 mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex flex-col gap-3 text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start">
                            {/* <div className="size-6 bg-primary rounded-sm"></div> */}
                            <p className="text-xs font-bold text-white uppercase tracking-[0.2em]">Priyanshi Shah | © {new Date().getFullYear()}</p>
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">All Rights Reserved.</p>
                    </div>
                    <div className="flex gap-12">
                        <a className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors"
                            href="https://www.linkedin.com/in/priyanshishah25" target='_blank'>LinkedIn</a>
                        <a className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors"
                            href="https://www.linkedin.com/in/priyanshishah25" target='_blank'>GitHub</a>
                        <a className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors"
                            href="mailto:shahpriyanshi1025@gmail.com">Email</a>
                    </div>
                </div>
            </footer>
    </>
  )
}

export default Footer