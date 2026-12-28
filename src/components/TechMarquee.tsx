import { skills } from "../data/portfolio";

export default function TechMarquee() {
  const items = [...skills, ...skills];

  return (
    <section className="tech-marquee" aria-label="Teknologi yang sedang dipelajari">
      <div className="tech-marquee__track">
        {items.map((skill, index) => (
          <span className="tech-marquee__item" key={`${skill.name}-${index}`}>
            <img src={skill.icon} alt="" aria-hidden="true" />
            {skill.name.toUpperCase()}
          </span>
        ))}
      </div>
    </section>
  );
}
