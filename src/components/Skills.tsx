import { useEffect, useState } from "react";
import { content, skills as fallbackSkills } from "../data/portfolio";
import { loadSkills, type PortfolioSkill } from "../lib/portfolioService";

const skillGroups = [
  { number: "01", title: "Frontend", description: "Membangun tampilan web yang rapi dan responsif.", category: "Frontend" },
  { number: "02", title: "Backend", description: "Mengolah logika aplikasi dan data di balik layar.", category: "Backend" },
  { number: "03", title: "Tools", description: "Tools yang membantu proses belajar dan pengembangan.", category: "Tools" },
];

export function LegacySkills() {
  return (
    <section id="skills" className="scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.skills.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.skills.title} <span className="text-[#ff6b3d]">{content.sections.skills.highlight}</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.skills.description}</p>
      </div>
      <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
        {fallbackSkills.map((skill) => (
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
  const [skills, setSkills] = useState<PortfolioSkill[]>(fallbackSkills);

  useEffect(() => {
    void loadSkills().then(setSkills);
  }, []);

  return (
    <section id="skills" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <div className="text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.skills.label}</span>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-[.95] tracking-tight md:text-7xl">Keahlian <span className="text-[#f6d45a]">teknis saya.</span></h2>
          <p className="mt-5 max-w-xl text-left text-sm leading-6 text-[#91a0b6]">Teknologi yang sedang saya pelajari dan gunakan untuk membangun website yang bermanfaat.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article className="skills-group-card" key={group.title}>
            <div className="mb-5">
              <div>
                <p className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{group.number} / {group.title}</p>
                <h3 className="mt-2 text-2xl font-medium text-white">{group.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#91a0b6]">{group.description}</p>
            </div>
            <div className="skills-items">
              {skills.filter((skill) => skill.category === group.category).map((skill) => (
                <div className="skills-item group" key={skill.name}>
                  <div className="flex size-9 shrink-0 items-center justify-center">
                    <img src={skill.icon} alt={`${skill.name} logo`} className="size-8 object-contain transition duration-300 group-hover:scale-110" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-medium text-white">{skill.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
