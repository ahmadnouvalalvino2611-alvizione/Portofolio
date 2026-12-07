import { content, skills } from "../data/portfolio";

export default function Skills() {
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
