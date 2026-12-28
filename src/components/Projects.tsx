import { useEffect, useState } from "react";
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
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setSelectedId(null);
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="projects-showcase-header mb-10 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">{content.sections.projects.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">Portfolio <span className="text-[#f6d45a]">Showcase</span></h2>
        <p className="mt-4 max-w-2xl text-[#a3a3a3]">Jelajahi proyek dan teknologi yang saya gunakan untuk terus berkembang.</p>
      </div>

      <div className="projects-showcase-tabs mb-10" role="tablist" aria-label="Kategori showcase">
        <button type="button" role="tab" aria-selected={showcaseTab === "projects"} className={showcaseTab === "projects" ? "is-active" : ""} onClick={() => setShowcaseTab("projects")}>Projects</button>
        <button type="button" role="tab" aria-selected={showcaseTab === "stack"} className={showcaseTab === "stack" ? "is-active" : ""} onClick={() => setShowcaseTab("stack")}>Tech Stack</button>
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
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter proyek">
        {filters.map((item) => <button type="button" className={`border px-3 py-2 text-xs transition ${filter === item ? "border-[#f6d45a] bg-[#f6d45a] text-[#080808]" : "border-white/15 text-[#a5a39b] hover:border-[#f6d45a]"}`} onClick={() => setFilter(item)} key={item}>{item}</button>)}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <article className={`group flex flex-col overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#f6d45a]/70 hover:bg-white/[0.07] ${project.featured ? "md:col-span-2" : ""}`} key={project.title}>
            <div className={`relative ${project.featured ? "h-72" : "h-56"} overflow-hidden bg-[#0c0c0c]/40`}>
              {project.image && <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-black/10 to-transparent" />
              <span className="absolute left-5 top-5 border border-white/20 bg-black/30 px-2 py-1 font-mono text-xs text-[#f6d45a] backdrop-blur-sm">0{index + 1}</span>
              {project.featured && <span className="absolute right-5 top-5 bg-[#f6d45a] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]">Featured project</span>}
              <span className="absolute bottom-5 left-5 text-xs tracking-widest text-white">{content.projects.caseStudy}</span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-4"><h3 className="font-serif text-2xl font-medium text-[#f5f5f5]">{project.title}</h3><span className="shrink-0 text-right font-mono text-[10px] uppercase tracking-wider text-[#a3a3a3]">{project.status}</span></div>
              <p className="mt-3 text-sm leading-6 text-[#a3a3a3]">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span className="border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-[#d4d4d4]" key={tech}>{tech}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#f6d45a] px-3 py-2 text-xs font-bold text-[#080808] transition hover:bg-white">Live Demo <ExternalLink size={14} /></a>}
                {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#f6d45a] px-3 py-2 text-xs text-[#f6d45a] transition hover:bg-[#f6d45a] hover:text-[#080808]"><GitBranch size={14} /> Source Code</a>}
                <button type="button" onClick={() => setSelectedId(project.id)} className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.02] px-3 py-2 text-xs text-[#a3a3a3] transition hover:border-[#f6d45a] hover:text-[#f6d45a]">Detail Proyek <ArrowUpRight size={14} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4" role="presentation" onClick={() => setSelectedId(null)}>
        <article className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/10 bg-[#151515]/90 shadow-[10px_10px_0_#f6d45a] backdrop-blur-md" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={(event) => event.stopPropagation()}>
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
      </div>}
      </div>
    </section>
  );
}
