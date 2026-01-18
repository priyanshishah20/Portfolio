import React from 'react'

const Skills = () => {
  return (
    <>
      <section className="w-full py-20 bg-white relative overflow-hidden" id="skills">
        <div className="max-w-360 mx-auto px-6 lg:px-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span
                className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4 block">Professional
                Capability</span>
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter text-charcoal">Skill Matrix</h2>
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
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-xl">code</span>
                </div>
                <h3 className="text-xl font-bold">Development</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> React</div>
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> JavaScript</div>
                <div className="skill-pill-secondary">jQuery</div>
                <div className="skill-pill-secondary">HTML5</div>
                <div className="skill-pill-secondary">CSS3</div>
                <div className="skill-pill-secondary">Bootstrap</div>
                <div className="skill-pill-secondary">SASS</div>
                <div className="skill-pill-secondary">WordPress</div>
                <div className="skill-pill-secondary">SQL</div>
              </div>
            </div>
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-xl">palette</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Design &amp; UI</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> Figma</div>
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> Tailwind CSS</div>
                <div className="skill-pill-secondary">Photoshop</div>
                <div className="skill-pill-secondary">Prototyping</div>
                <div className="skill-pill-secondary">Illustrator</div>
                <div className="skill-pill-secondary">UX Research</div>
              </div>
            </div>
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div
                  className="size-10 bg-charcoal rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-xl">settings_input_component</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Tools &amp; Workflow</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> Git / GitHub</div>
                <div className="skill-pill-primary"><span
                  className="material-symbols-outlined text-sm">verified</span> Cursor</div>
                <div className="skill-pill-secondary">VS Code</div>
                <div className="skill-pill-secondary">Visual Studio</div>
                <div className="skill-pill-secondary">Stitch</div>
                <div className="skill-pill-secondary">Vercel</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Skills