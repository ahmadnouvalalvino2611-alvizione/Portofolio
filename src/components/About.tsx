import { content, profile } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.about.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">{content.sections.about.title}<br /><span className="text-[#ff6b3d]">{content.sections.about.highlight}</span></h2>
      </div>

      <div className="max-w-4xl text-left">
        <div className="about-card">
          {profile.about.map((paragraph) => <p className="text-base leading-7 text-[#a5a39b] md:text-lg" key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
