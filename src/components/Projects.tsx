import { useState } from "react";
import { ExternalLink, GitBranch, X } from "lucide-react";
import { content, projects } from "../data/portfolio";

export default function Projects() {
  const [filter, setFilter] = useState(content.projects.filterAll);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const filters = [content.projects.filterAll, ...new Set(projects.flatMap((project) => project.tech))];
  const visibleProjects = filter === content.projects.filterAll ? projects : projects.filter((project) => project.tech.includes(filter));
  const selectedProject = projects.find((project) => project.id === selectedId);

  return (
    <section id="projects" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.projects.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">Hal-hal yang<br /><span className="text-[#ff6b3d]">pernah saya buat.</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.projects.description}</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter proyek">
        {filters.map((item) => <button type="button" className={`border px-3 py-2 text-xs transition ${filter === item ? "border-[#ff6b3d] bg-[#ff6b3d] text-[#080d1c]" : "border-white/15 text-[#a5a39b] hover:border-[#ff6b3d]"}`} onClick={() => setFilter(item)} key={item}>{item}</button>)}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <article className="group cursor-pointer border border-white/10 transition duration-300 hover:-translate-y-1 hover:border-[#ff6b3d] focus:outline-none focus:ring-2 focus:ring-[#ff6b3d]" key={project.title} onClick={() => setSelectedId(project.id)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && setSelectedId(project.id)}>
            <div className={`relative flex h-56 flex-col items-start justify-center gap-3 p-6 ${index === 0 ? "bg-[#f1f0eb] text-[#151515]" : index === 1 ? "bg-[#6b6b64] text-[#151515]" : "bg-[#ff6b3d] text-[#080d1c]"}`}>
              {project.image && <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1c]/90 via-transparent to-transparent" />
              <span className="absolute right-6 top-6 font-mono text-xs">0{index + 1}</span>
              <span className="relative z-10 text-7xl font-bold">{"</>"}</span>
              <span className="text-xs tracking-widest">VIEW CASE STUDY ↗</span>
            </div>

            <div className="p-6">
              <h3 className="font-serif text-2xl font-medium">{project.title}</h3>
              <p className="mt-2 text-sm text-[#a5a39b]">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span className="bg-[#22221f] px-2 py-1 text-xs text-[#f1f0eb]" key={tech}>{tech}</span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#ff6b3d] underline underline-offset-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitBranch size={17} /> {content.projects.source}
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={17} />
                    {content.projects.demo}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5" role="presentation" onClick={() => setSelectedId(null)}>
        <article className="relative w-full max-w-xl border border-[#f1f0eb] bg-[#080d1c] p-8 shadow-[10px_10px_0_#ff6b3d]" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={(event) => event.stopPropagation()}>
          <button type="button" className="absolute right-4 top-4 text-[#f1f0eb]" onClick={() => setSelectedId(null)} aria-label="Tutup detail"><X size={20} /></button>
          <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.projects.modal} / {selectedProject.status}</span>
          <h2 className="my-4 text-4xl font-bold">{selectedProject.title}</h2>
          <p className="text-[#a5a39b]">{selectedProject.detail}</p>
          <div className="mt-5 flex flex-wrap gap-2">{selectedProject.tech.map((tech) => <span className="bg-[#22221f] px-2 py-1 text-xs" key={tech}>{tech}</span>)}</div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#ff6b3d] underline underline-offset-4">{selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noreferrer"><GitBranch size={17} /> GitHub</a>}{selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Live demo</a>}</div>
        </article>
      </div>}
    </section>
  );
}
