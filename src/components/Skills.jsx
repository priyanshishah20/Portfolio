import React from 'react'

const Skills = () => {
  return (
    <>
      <section className="w-full py-20 bg-white dark:bg-charcoal relative overflow-hidden dark:border-t dark:border-white/10 " id="skills">
        <div className="max-w-360 mx-auto px-6 lg:px-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span
                className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Professional
                Capability</span>
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter text-charcoal dark:text-white">Skill Matrix</h2>
            </div>
            <p className="text-slate-custom font-medium max-w-md leading-relaxed">
              A comprehensive overview of my technical stack, categorized by domain and mastery level to
              ensure immediate validation of project requirements.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary dark:border-white/10 dark:bg-white/5">
                  <span className="material-symbols-outlined text-xl">code</span>
                </div>
                <h3 className="text-xl font-bold dark:text-white">Development</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none "><span
                  className="material-symbols-outlined text-sm">verified</span> React</div>
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none"><span
                  className="material-symbols-outlined text-sm">verified</span> JavaScript</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">jQuery</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">HTML5</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">CSS3</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Bootstrap</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">SASS</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">WordPress</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">SQL</div>
              </div>
            </div>
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary dark:border-white/10 dark:bg-white/5">
                  <span className="material-symbols-outlined text-xl">palette</span>
                </div>
                <h3 className="text-xl font-bold dark:text-white">Design &amp; UI</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none"><span
                  className="material-symbols-outlined text-sm">verified</span> Figma</div>
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none"><span
                  className="material-symbols-outlined text-sm">verified</span> Tailwind CSS</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Photoshop</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Prototyping</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Illustrator</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">UX Research</div>
              </div>
            </div>
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary dark:border-white/10 dark:bg-white/5">
                  <span className="material-symbols-outlined text-xl">settings_input_component</span>
                </div>
                <h3 className="text-xl font-bold dark:text-white">Tools &amp; Workflow</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none">
                  <span className="material-symbols-outlined text-sm">verified</span> Git / GitHub</div>
                <div className="skill-pill-primary dark:text-primary dark:bg-primary/10 dark:border-primary/30 dark:border dark:shadow-none">
                <span className="material-symbols-outlined text-sm">verified</span> Cursor</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">VS Code</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Visual Studio</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Stitch</div>
                <div className="skill-pill-secondary dark:border-white/10 dark:text-[#94a3b8] dark:bg-white/5">Vercel</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Skills