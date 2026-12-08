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
        <div className="text-left">
          <span className="font-mono text-xs tracking-[.2em] text-[#86efac]">{content.sections.skills.label}</span>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-[.95] tracking-tight md:text-7xl">Keahlian <span className="text-[#86efac]">teknis saya.</span></h2>
          <p className="mt-5 max-w-xl text-left text-sm leading-6 text-[#91a0b6]">Teknologi yang sedang saya pelajari dan gunakan untuk membangun website yang bermanfaat.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {skillGroups.flatMap((group) => group.names).map((name) => {
          const skill = skills.find((item) => item.name === name);
          return skill ? (
            <article className="group flex min-h-56 flex-col justify-end border border-white/10 bg-[#090909] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/70" key={name}>
              <div className="flex flex-1 items-center justify-center">
                <img src={skill.icon} alt={`${name} logo`} className="size-14 object-contain transition duration-300 group-hover:scale-110" loading="lazy" />
              </div>
              <h3 className="mt-5 text-center text-sm font-medium text-white">{name}</h3>
            </article>
          ) : null;
        })}
      </div>
    </section>
  );
}
