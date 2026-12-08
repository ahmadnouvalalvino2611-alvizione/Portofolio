import { content, skills } from "../data/portfolio";

const skillGroups = [
  { number: "01", title: "Frontend", description: "Membangun tampilan web yang rapi dan responsif.", names: ["HTML", "CSS", "JavaScript", "TypeScript", "React"] },
  { number: "02", title: "Backend & data", description: "Mengolah logika aplikasi dan data di balik layar.", names: ["Adonis.js", "PHP", "Laravel", "MySQL"] },
  { number: "03", title: "Tools & eksplorasi", description: "Tools yang membantu proses belajar dan pengembangan.", names: ["Python", "Git"] },
];

export function LegacySkills() {
  return (
    <section id="skills" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.skills.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.skills.title} <span className="text-[#ff6b3d]">{content.sections.skills.highlight}</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.skills.description}</p>
      </div>
      <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
        {skills.map((skill) => (
          <div className="flex min-h-28 items-center gap-3 border-b border-r border-white/10 p-4 transition hover:bg-[#ff6b3d] hover:text-[#080d1c]" key={skill.name}>
            <div className="grid size-10 shrink-0 place-items-center">
              <img src={skill.icon} alt={`${skill.name} logo`} loading="lazy" />
            </div>
            <div>
              <h3 className="font-bold">{skill.name}</h3>
              <p className="text-xs text-[#a5a39b]">{skill.category} · {skill.level}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.skills.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.skills.title} <span className="text-[#ff6b3d]">{content.sections.skills.highlight}</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.skills.description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {skillGroups.map((group) => (
          <article className="rounded-xl border border-white/10 bg-[#151d2d] p-6 transition hover:-translate-y-1 hover:border-[#ff6b3d]/50" key={group.number}>
            <span className="font-mono text-sm font-bold tracking-[.15em] text-[#ff6b3d]">{group.number}</span>
            <h3 className="mt-5 text-xl font-bold text-[#f8fafc]">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.names.map((name) => {
                  const skill = skills.find((item) => item.name === name);

                  return skill ? (
                    <span className="grid size-12 place-items-center rounded-xl border border-white/15 bg-[#0d1422] p-2 transition hover:-translate-y-1 hover:border-green-300/60 hover:bg-green-400/10" key={name} title={name}>
                      <img src={skill.icon} alt={`${name} logo`} className="size-8 object-contain" loading="lazy" />
                    </span>
                  ) : null;
                })}
              </div>
          </article>
        ))}
      </div>
    </section>
  );
}
