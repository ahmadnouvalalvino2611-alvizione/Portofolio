import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { content, hobbies as fallbackHobbies, profile as fallbackProfile } from "../data/portfolio";
import { loadHobbies, loadProfile, type PortfolioHobby, type PortfolioProfile } from "../lib/portfolioService";

const hobbyDescriptions: Record<string, string> = {
  Berlari: "Menjaga energi dan melatih konsistensi di luar.",
  "Bermain Game": "Mencari inspirasi dari cara game membangun interaksi dan cerita.",
  "Bermain Sepak Bola": "Belajar kerja sama, komunikasi, dan membaca situasi dengan cepat.",
  Voli: "Aktivitas ringan yang mengajarkan ritme dan kekompakan bersama tim.",
};

export default function About() {
  const [profile, setProfile] = useState<PortfolioProfile>(fallbackProfile);
  const [hobbies, setHobbies] = useState<PortfolioHobby[]>(fallbackHobbies);
  const aboutSection = content.sections.about;

  useEffect(() => {
    void loadProfile().then(setProfile);
    void loadHobbies().then(setHobbies);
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
            <div><span>SAAT INI</span><strong>{profile.class} · {profile.school}</strong></div>
            <div><span>LAHIR</span><strong><CalendarDays size={15} /> {profile.birthDate}</strong></div>
          </div>
          <div className="about-reference-identity">
            <div><h3>{profile.name}</h3><p>{profile.description}</p></div>
          </div>
        </div>
      </div>

      <div className="about-hobbies">
        <div className="mb-7 flex items-end justify-between gap-5">
          <div>
            <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">DI LUAR KODE</span>
            <h3 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-6xl">Hobi <span className="text-[#f6d45a]">saya.</span></h3>
          </div>
        </div>
        <div className="about-hobbies-grid">
          {hobbies.map((hobby) => (
            <article className="hobby-card group relative flex min-w-0 flex-col overflow-hidden" key={hobby.title}>
              <figure className="relative aspect-[4/5] overflow-hidden bg-[#111d30]">
                <img src={hobby.image} alt={hobby.title} className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101d] via-transparent to-transparent opacity-90" />
                <figcaption className="absolute inset-x-5 bottom-5"><span className="mb-3 block h-px w-10 bg-[#f6d45a] transition-all duration-300 group-hover:w-20" /><h4 className="text-lg font-bold uppercase leading-tight tracking-wide text-white">{hobby.title}</h4></figcaption>
              </figure>
              <p className="flex-1 p-5 text-sm leading-6">{hobby.description || hobbyDescriptions[hobby.title] || "Aktivitas yang membantu saya terus berkembang."}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
