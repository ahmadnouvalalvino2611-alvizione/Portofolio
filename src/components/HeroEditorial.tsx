import { ArrowDownRight, ArrowUpRight, CalendarDays, Code2, MapPin } from "lucide-react";
import { content, hobbies, profile, projects, skills } from "../data/portfolio";

export default function HeroEditorial() {
  return (
    <section id="home" className="hero-editorial">
      <div className="hero-editorial__intro">
        <p className="hero-editorial__eyebrow"><span className="hero-editorial__eyebrow-line" /> Portofolio pribadi / 2026</p>
        <span className="hero-editorial__status"><i /> Terbuka untuk belajar & kolaborasi</span>
        <p className="hero-editorial__greeting">{content.hero.greeting}</p>
        <h1>{profile.firstName}<br /><em>{profile.lastName}.</em></h1>
        <p className="hero-editorial__role">{profile.role} <span>—</span> {content.hero.tagline}</p>
        <p className="hero-editorial__description">{profile.description}</p>
        <div className="hero-editorial__actions">
          <a href="#projects" className="editorial-button editorial-button--solid">{content.hero.projectsCta}<ArrowDownRight size={18} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="editorial-button editorial-button--text"><Code2 size={17} /> GitHub <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-editorial__stats" aria-label="Ringkasan portofolio">
          <div><strong>{projects.length}</strong><span>Proyek</span></div>
          <div><strong>{skills.length}</strong><span>Teknologi</span></div>
          <div><strong>{hobbies.length}</strong><span>Hobi</span></div>
        </div>
        <div className="hero-editorial__socials">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
          <a href={profile.tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={13} /></a>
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
