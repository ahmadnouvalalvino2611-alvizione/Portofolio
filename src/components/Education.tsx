import { GraduationCap } from "lucide-react";
import { content, education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.education.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.education.title} <span className="text-[#ff6b3d]">{content.sections.education.highlight}</span></h2>
      </div>
      <div className="grid border-t border-white/10 lg:grid-cols-3">
        {education.map((item) => (
          <article className="flex min-w-0 flex-col items-center justify-center gap-3 border-b border-white/10 py-6 text-center lg:border-b-0 lg:px-4" key={`${item.school}-${item.year}`}>
            <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ff6b3d] text-[#080d1c]" aria-hidden="true"><GraduationCap /></div>
            <div>
              <span className="font-mono text-xs text-[#a5a39b]">{item.year}</span>
              <h3 className="mt-1 font-bold">{item.school}</h3>
              <p className="text-sm text-[#a5a39b]">{item.major}</p>
              {item.description && <p>{item.description}</p>}
              {item.focus && <div className="mt-3 flex flex-wrap justify-center gap-2">{item.focus.map((topic) => <span className="border border-[#292929] px-2 py-1 text-[10px] uppercase tracking-wider text-[#a3a3a3]" key={topic}>{topic}</span>)}</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
