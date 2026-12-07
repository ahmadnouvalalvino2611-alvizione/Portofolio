import { content, profile } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#a5a39b]">{content.sections.about.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">{content.sections.about.title}<br /><span className="text-[#ff6b3d]">{content.sections.about.highlight}</span></h2>
        <p className="mt-4 text-[#a5a39b]">{content.sections.about.description}</p>
      </div>

      <div className="max-w-4xl text-left">
        <h3 className="text-3xl font-bold text-[#f8fafc] md:text-4xl">{content.aboutHeading}</h3>
        {profile.about.map((paragraph) => <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#a5a39b] md:text-lg" key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
