const ProjectModal = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 backdrop-blur-sm p-6">
      <div className="bg-white dark:bg-charcoal w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm relative shadow-2xl">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 size-10 bg-white dark:bg-charcoal shadow-lg rounded-full flex items-center justify-center hover:bg-primary hover:text-white dark:hover:text-charcoal dark:hover:bg-primary transition"
        >✕</button>

        {/* Content */}
        <div className="grid lg:grid-cols-2">
          <img src={project.projectImage} alt={project.projectName} loading='lazy'
            className="w-full h-64 lg:h-full object-cover"
          />

          <div className="p-8 lg:p-14">
            <h2 className="text-3xl font-black dark:text-white mb-4">{project.projectName}</h2>
            <p className="text-slate-custom text-sm mb-6">{project.projectInfo}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.techStack.map((tech, i) => (
                <span key={i}
                  className="px-3 py-1 text-[10px] font-bold rounded-full bg-primary/5 text-primary dark:bg-white/5 dark:border-primary/20 border"
                >{tech}</span>
              ))}
            </div>

            <div className="flex gap-4">
              <a href={project.liveUrl} target="_blank"
                className="flex-1 py-3 bg-primary text-white dark:text-charcoal text-xs font-black uppercase amber-shadow hover:brightness-105 transition-all tracking-widest flex items-center justify-center"
              >Live Site
              </a>

              <a href={project.viewCode} target="_blank"
                className="flex-1 py-3 border text-xs font-black uppercase tracking-widest dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 dark:text-white hover:border-charcoal/20 transition-all shadow-sm flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[14px] mr-2">terminal</span> View Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
