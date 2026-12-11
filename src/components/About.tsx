import { CalendarDays, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { content, profile as fallbackProfile } from "../data/portfolio";
import { loadProfile, type PortfolioProfile } from "../lib/portfolioService";

export default function About() {
  const [profile, setProfile] = useState<PortfolioProfile>(fallbackProfile);
  const aboutSection = content.sections.about;

  useEffect(() => {
    void loadProfile().then(setProfile);
  }, []);

  return (
    <section id="about" className="about-section scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="about-heading mb-12 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">{aboutSection.label}</span>
        <h2 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-none tracking-tight md:text-7xl">{aboutSection.title} <span className="text-[#f6d45a]">{aboutSection.highlight}.</span></h2>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-[#91a0b6]">{aboutSection.description}</p>
      </div>

      <div className="about-reference-layout">
        <div className="about-reference-photo"><img src="/PotoProfil.webp" alt={`Foto profil ${profile.name}`} loading="lazy" /></div>
        <div className="about-reference-content">
          <article className="about-reference-card">
            <span className="about-reference-label">01 / MINAT SAAT INI</span>
            <h3>Belajar dan membangun.</h3>
            <p>{profile.about?.[0] ?? fallbackProfile.about[0]}</p>
          </article>
          <article className="about-reference-card">
            <span className="about-reference-label">02 / TENTANG PORTOFOLIO INI</span>
            <h3>Ruang untuk berkembang.</h3>
            <p>{profile.about?.[1] ?? fallbackProfile.about[1]}</p>
          </article>
          <div className="about-reference-facts" aria-label="Informasi pribadi">
            <a href={profile.locationUrl} target="_blank" rel="noreferrer"><span>ALAMAT</span><strong><MapPin size={15} /> {profile.location.split(",")[0]}</strong></a>
            <div><span>SAAT INI</span><strong>{profile.class} · {profile.school}</strong></div>
            <div><span>LAHIR</span><strong><CalendarDays size={15} /> {profile.birthDate}</strong></div>
          </div>
          <div className="about-reference-identity">
            <div><h3>{profile.name}</h3><p>{profile.description}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
