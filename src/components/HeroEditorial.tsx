import { useEffect, useState } from "react";
import { ArrowDownRight, CalendarDays, MapPin } from "lucide-react";
import { content, hobbies, profile, projects, skills } from "../data/portfolio";

export default function HeroEditorial() {
  const typewriterText = `${profile.role} — ${content.hero.tagline}`;
  const [typedText, setTypedText] = useState("");
  useEffect(() => {
    const typewriterPhrases = [
      content.hero.tagline,
      "membangun web yang responsif.",
      "terus belajar teknologi baru."
    ];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let timer: number;
    const typeNextCharacter = () => {
      const phrase = typewriterPhrases[phraseIndex];
      characterIndex += isDeleting ? -1 : 1;
      setTypedText(phrase.slice(0, characterIndex));

      if (!isDeleting && characterIndex === phrase.length) {
        isDeleting = true;
        timer = window.setTimeout(typeNextCharacter, 1500);
        return;
      }

      if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typewriterPhrases.length;
        timer = window.setTimeout(typeNextCharacter, 320);
        return;
      }

      timer = window.setTimeout(typeNextCharacter, isDeleting ? 28 : 55);
    };

    timer = window.setTimeout(typeNextCharacter, 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="hero-editorial">
      <div className="hero-editorial__intro">
        <p className="hero-editorial__eyebrow"><span className="hero-editorial__eyebrow-line" /> Portofolio pribadi / 2026</p>
        <span className="hero-editorial__status"><i /> {content.hero.availability}</span>
        <p className="hero-editorial__greeting">{content.hero.greeting}</p>
        <h1>{profile.firstName}<br /><em>{profile.lastName}.</em></h1>
        <p className="hero-editorial__role hero-editorial__role--typewriter" aria-label={typewriterText}>{profile.role} <span>—</span> {typedText}<span className="hero-editorial__typewriter-cursor" aria-hidden="true" /></p>
        <p className="hero-editorial__role">{profile.role} <span>—</span> {content.hero.tagline}</p>
        <p className="hero-editorial__description">{profile.description}</p>
        <div className="hero-editorial__actions">
          <a href="#projects" className="editorial-button editorial-button--solid">{content.hero.projectsCta}<ArrowDownRight size={18} /></a>
          <a href="#contact" className="editorial-button editorial-button--text">Hubungi Saya <ArrowDownRight size={16} /></a>
        </div>
        <div className="hero-editorial__stats" aria-label="Ringkasan portofolio">
          <div><strong>{projects.length}</strong><span>Proyek</span></div>
          <div><strong>{skills.length}</strong><span>Teknologi</span></div>
          <div><strong>{hobbies.length}</strong><span>Hobi</span></div>
        </div>
      </div>
      <div className="hero-editorial__visual-column">
        <div className="hero-editorial__portrait-wrap">
          <div className="hero-editorial__portrait-label"></div>
          <div className="hero-editorial__portrait" role="img" aria-label={`Foto profil ${profile.name}`}>
            <img src="/PotoProfil.webp" alt={`Foto profil ${profile.name}`} />
          </div>
          <p className="hero-editorial__portrait-caption">Belajar, membuat,<br />dan terus berkembang.</p>
        </div>
        <aside className="hero-editorial__details" aria-label="Informasi singkat">
          <div><span className="hero-editorial__detail-number">01</span><span className="hero-editorial__detail-label">Alamat</span><a href={profile.locationUrl} target="_blank" rel="noreferrer"><MapPin size={14} /> {profile.location.split(",")[0]}</a></div>
          <div><span className="hero-editorial__detail-number">02</span><span className="hero-editorial__detail-label">Saat ini</span><p>{profile.class} · {profile.school}</p></div>
          <div><span className="hero-editorial__detail-number">03</span><span className="hero-editorial__detail-label">Lahir</span><p><CalendarDays size={14} /> {profile.birthDate}</p></div>
        </aside>
      </div>
      <a className="hero-editorial__scroll" href="#hobbies" aria-label="Scroll ke hobi">
        <span>Scroll untuk melihat lebih banyak</span>
        <ArrowDownRight size={16} />
      </a>
    </section>
  );
}
