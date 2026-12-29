import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, GitBranch, X } from "lucide-react";
import { content, projects as fallbackProjects, skills as fallbackSkills } from "../data/portfolio";
import { loadProjects, loadSkills, type PortfolioProject, type PortfolioSkill } from "../lib/portfolioService";

const skillGroups = [
  { number: "01", title: "Frontend", description: "Membangun tampilan web yang rapi dan responsif.", category: "Frontend" },
  { number: "02", title: "Backend", description: "Mengolah logika aplikasi dan data di balik layar.", category: "Backend" },
  { number: "03", title: "Tools", description: "Tools yang membantu proses belajar dan pengembangan.", category: "Tools" },
];

const categoryKey = (value: string) => value.toLowerCase().replace(/[^a-z]/g, "");

export default function Projects() {
  const [projects, setProjects] = useState<PortfolioProject[]>(fallbackProjects);
  const [skills, setSkills] = useState<PortfolioSkill[]>(fallbackSkills);
  const [showcaseTab, setShowcaseTab] = useState<"projects" | "stack">("projects");
  const [filter, setFilter] = useState(content.projects.filterAll);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filters = [content.projects.filterAll, ...new Set(projects.flatMap((project) => project.tech))];
  const visibleProjects = filter === content.projects.filterAll ? projects : projects.filter((project) => project.tech.includes(filter));
  const selectedProject = projects.find((project) => project.id === selectedId);

  useEffect(() => {
    void loadProjects().then((rows) => {
      const wedding = fallbackProjects.find((project) => project.title === "Undangan Wedding");
      const exists = wedding && rows.some((project) =>
        project.repo === wedding.repo || project.demo === wedding.demo ||
        project.title.trim().toLowerCase() === wedding.title.toLowerCase()
      );
      setProjects(wedding && !exists ? [...rows, { ...wedding, id: Math.max(0, ...rows.map((project) => project.id)) + 1 }] : rows);
    });
    void loadSkills().then(setSkills);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="projects-showcase-header mb-10 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">{content.sections.projects.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">Karya &amp; keahlian</h2>
        <p className="mt-4 max-w-2xl text-[#a3a3a3]">Jelajahi proyek dan teknologi yang saya gunakan untuk terus berkembang.</p>
      </div>

      <div className="projects-showcase-tabs mb-10" role="tablist" aria-label="Kategori showcase">
        <button type="button" role="tab" aria-selected={showcaseTab === "projects"} className={showcaseTab === "projects" ? "is-active" : ""} onClick={() => setShowcaseTab("projects")}>Proyek</button>
        <button type="button" role="tab" aria-selected={showcaseTab === "stack"} className={showcaseTab === "stack" ? "is-active" : ""} onClick={() => setShowcaseTab("stack")}>Keahlian</button>
      </div>

      <div className={`projects-skills mb-10 ${showcaseTab === "stack" ? "" : "hidden"}`}>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">KEAHLIAN TEKNIS SAYA</span>
            <h3 className="mt-2 text-2xl font-medium text-white md:text-3xl">Teknologi yang saya gunakan.</h3>
          </div>
          <span className="hidden font-mono text-xs text-[#91a0b6] sm:block">{skills.length} teknologi</span>
        </div>
        <div className="projects-skill-groups">
          {skillGroups.map((group) => (
            <article className="projects-skill-group" key={group.title}>
              <div className="projects-skill-group-heading">
                <span>{group.number} / {group.title}</span>
                <h4>{group.title}</h4>
                <p>{group.description}</p>
              </div>
              <div className="projects-skill-items">
                {skills.filter((skill) => categoryKey(skill.category) === categoryKey(group.category)).map((skill) => (
                  <div className="projects-skill-item" key={skill.name}>
                    <img src={skill.icon} alt={`${skill.name} logo`} loading="lazy" />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={showcaseTab === "projects" ? "" : "hidden"}>
      <div className="project-toolbar">
        <p role="status">{visibleProjects.length} proyek{filter !== content.projects.filterAll && ` dengan teknologi ${filter}`}</p>
        <label>Teknologi
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {filters.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="project-gallery">
        {visibleProjects.map((project) => (
          <article className={`project-card group flex flex-col overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#f6d45a]/70 hover:bg-white/[0.07] ${project.featured ? "project-card--featured" : ""}`} key={project.title}>
            <div className={`relative ${project.featured ? "h-72" : "h-56"} overflow-hidden bg-[#0c0c0c]/40`}>
              {project.image && <img src={project.image} alt={project.title} style={project.image === "/the-last-night.webp" ? { objectPosition: "center top" } : undefined} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-black/10 to-transparent" />
              {project.featured && <span className="absolute right-5 top-5 bg-[#f6d45a] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]">Proyek unggulan</span>}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[#a3a3a3]">{project.status}</span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#f5f5f5]">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#a3a3a3]">{project.description}</p>

              {project.featured && project.features.length > 0 && (
                <ul aria-label="Fitur utama" className="mt-4 space-y-1 border-l-2 border-[#f6d45a] pl-3 text-sm">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span className="border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-[#d4d4d4]" key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                {project.demo && (
                  <a className="project-primary" href={project.demo} target="_blank" rel="noreferrer"
                    aria-label={`Lihat demo ${project.title}`}>
                    Demo <ExternalLink size={16} aria-hidden />
                  </a>
                )}
                <button type="button" className={project.demo ? "" : "project-primary"}
                  aria-label={`Lihat detail proyek ${project.title}`} aria-haspopup="dialog"
                  onClick={() => setSelectedId(project.id)}>
                  Detail <ArrowUpRight size={16} aria-hidden />
                </button>
                {project.repo && (
                  <a className="project-source" href={project.repo} target="_blank" rel="noreferrer"
                    title="Kode sumber" aria-label={`Kode sumber ${project.title}`}>
                    <GitBranch size={18} aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && <dialog ref={dialogRef} aria-label={selectedProject.title}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto border border-white/10 bg-[#151515] p-0 text-[#f5f5f5] backdrop:bg-black/80"
        onCancel={() => setSelectedId(null)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setSelectedId(null);
        }}>
        <article>
          <button type="button" className="absolute right-4 top-4 z-10 grid size-9 place-items-center bg-[#080808]/80 text-[#f5f5f5] transition hover:text-[#f6d45a]" onClick={() => setSelectedId(null)} aria-label="Tutup detail"><X size={20} /></button>
          {selectedProject.image && <div className="flex h-56 items-center justify-center overflow-hidden bg-[#080808]/60 sm:h-80">
            <img src={selectedProject.image} alt={`Pratinjau ${selectedProject.title}`} className="h-full w-full object-contain" />
          </div>}
          <div className="p-6 sm:p-8">
          <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">{content.projects.modal} / {selectedProject.status}</span>
          <h2 className="my-4 text-3xl font-bold text-[#f5f5f5] sm:text-4xl">{selectedProject.title}</h2>
          <p className="leading-7 text-[#a3a3a3]">{selectedProject.detail}</p>
          <ul className="mt-5 grid gap-2 text-sm text-[#d4d4d4] sm:grid-cols-3">{selectedProject.features.map((feature) => <li className="border-l-2 border-[#f6d45a] pl-3" key={feature}>{feature}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-2">{selectedProject.tech.map((tech) => <span className="border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-[#d4d4d4]" key={tech}>{tech}</span>)}</div>
          <div className="mt-6 flex flex-wrap gap-3">
            {selectedProject.repo && <a href={selectedProject.repo} target="_blank" rel="noreferrer" className="border border-[#f1f0eb] px-4 py-2 text-sm transition hover:bg-[#f1f0eb] hover:text-[#080808]">Repository GitHub ↗</a>}
            {selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="bg-[#f6d45a] px-4 py-2 text-sm font-bold text-[#080808] transition hover:bg-white">Lihat Demo ↗</a>}
          </div>
          </div>
        </article>
      </dialog>}
      </div>
    </section>
  );
}
