import { ArrowUpRight } from "lucide-react";
import { content, profile, services } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.about.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">{content.sections.about.title}<br /><span className="text-[#ff6b3d]">{content.sections.about.highlight}</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.about.description}</p>
      </div>

      <div className="max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-bold">{content.aboutHeading}</h3>
          {profile.about.map((paragraph) => <p className="mt-4 text-[#a5a39b]" key={paragraph}>{paragraph}</p>)}
        </div>

        <div className="mt-12 ml-8 max-w-4xl md:ml-24">
          {services.map((service) => <div className="grid grid-cols-[42px_1fr_20px] items-start gap-4 border-t border-white/10 py-5 last:border-b" key={service.number}><span className="pt-1 font-mono text-xs text-[#a5a39b]">{service.number}</span><div><h3 className="font-bold">{service.title}</h3><p className="mt-1 text-sm text-[#a5a39b]">{service.description}</p></div><ArrowUpRight className="mt-1" size={20} /></div>)}
        </div>
      </div>
    </section>
  );
}
