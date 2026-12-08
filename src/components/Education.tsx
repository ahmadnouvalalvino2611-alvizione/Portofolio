import { GraduationCap } from "lucide-react";
import { content, education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.education.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.education.title} <span className="text-[#ff6b3d]">{content.sections.education.highlight}</span></h2>
      </div>
      <div className="grid border-t border-white/10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {education[0] && (
          <article className="flex flex-col items-center justify-center gap-3 border-b border-white/10 py-6 text-center lg:border-b-0" key={`${education[0].school}-${education[0].year}`}>
            <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ff6b3d] text-[#080d1c]" aria-hidden="true"><GraduationCap /></div>
            <div>
              <span className="font-mono text-xs text-[#a5a39b]">{education[0].year}</span>
              <h3 className="mt-1 font-bold">{education[0].school}</h3>
              <p className="text-sm text-[#a5a39b]">{education[0].major}</p>
              {education[0].description && <p>{education[0].description}</p>}
            </div>
          </article>
        )}
        <div className="flex flex-col lg:-translate-x-24 lg:flex-row lg:items-stretch lg:justify-start lg:gap-4">
          {education.slice(1).map((item) => (
            <article className="flex flex-1 flex-col items-center justify-center gap-3 border-b border-white/10 py-6 text-center lg:max-w-none lg:border-b-0 lg:pl-0" key={`${item.school}-${item.year}`}>
              <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ff6b3d] text-[#080d1c]" aria-hidden="true"><GraduationCap /></div>
              <div>
                <span className="font-mono text-xs text-[#a5a39b]">{item.year}</span>
                <h3 className="mt-1 font-bold">{item.school}</h3>
                <p className="text-sm text-[#a5a39b]">{item.major}</p>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
