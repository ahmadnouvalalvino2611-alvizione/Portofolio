import { useEffect, useState } from "react";
import { BriefcaseBusiness } from "lucide-react";
import { content } from "../data/portfolio";
import { loadExperiences, type PortfolioExperience } from "../lib/portfolioService";

export default function Experience() {
  const [experiences, setExperiences] = useState<PortfolioExperience[]>([]);

  useEffect(() => {
    void loadExperiences().then(setExperiences);
  }, []);

  if (!experiences.length) return null;

  return (
    <section id="experience" className="scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">{content.sections.experience.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.experience.title} <span className="text-[#f6d45a]">{content.sections.experience.highlight}</span></h2>
      </div>
      <div className="experience-list grid gap-4">
        {experiences.map((item) => (
          <article className="experience-card border border-white/10 bg-[#111] p-6" key={item.id}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f6d45a] text-[#080808]"><BriefcaseBusiness size={19} /></div>
              <span className="font-mono text-xs text-[#a5a39b]">{item.startDate}{item.endDate ? ` — ${item.endDate}` : " — Sekarang"}</span>
            </div>
            <h3 className="text-xl font-bold text-white">{item.position}</h3>
            <p className="mt-1 text-sm text-[#f6d45a]">{item.organization}{item.location ? ` · ${item.location}` : ""}</p>
            {item.description && <p className="mt-4 text-sm leading-7 text-[#a5a39b]">{item.description}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
