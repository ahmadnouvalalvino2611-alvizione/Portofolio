import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { content, favoriteFilms, favoriteGames, favoriteSongs, hobbies as fallbackHobbies, profile as fallbackProfile } from "../data/portfolio";
import { loadHobbies, loadProfile, type PortfolioHobby, type PortfolioProfile } from "../lib/portfolioService";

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

      <div className="about-taste-map">
        <div className="about-taste-heading">
          <span className="font-mono text-xs tracking-[.2em] text-[#f6d45a]">DI LUAR KODE</span>
          <h3 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-6xl">Peta <span className="text-[#f6d45a]">selera saya.</span></h3>
          <p>Hal-hal kecil yang menemani waktu luang, memberi inspirasi, dan membuat saya tetap bersemangat.</p>
        </div>

        <div className="about-taste-list">
          <article className="about-taste-row about-taste-hobbies">
            <div className="about-taste-index">01</div>
            <div className="about-taste-copy"><span>AKTIVITAS</span><h4>Yang saya lakukan</h4><div className="about-hobby-gallery">{hobbies.map((hobby) => <figure key={hobby.title}><img src={hobby.image} alt={hobby.title} loading="lazy" /><figcaption>{hobby.title}</figcaption></figure>)}</div><div className="about-hobby-tags">{hobbies.map((hobby) => <span key={hobby.title}>{hobby.title}</span>)}</div></div>
          </article>

          <article className="about-taste-row">
            <div className="about-taste-index">02</div>
            <div className="about-taste-copy"><span>YANG SEDANG DIMAINKAN</span><h4>Game pilihan</h4><div className="about-game-list">{favoriteGames.map((game, index) => <div className="about-game-item" key={game.title}><b>0{index + 1}</b><img src={game.image} alt="" loading="lazy" /><strong>{game.title}</strong></div>)}</div></div>
          </article>

          <article className="about-taste-row">
            <div className="about-taste-index">03</div>
            <div className="about-taste-copy"><span>SOUNDTRACK HARIAN</span><h4>Lagu yang sering diputar</h4><div className="about-song-list">{favoriteSongs.map((song) => <div className="about-song-item" key={song.title}><img src={song.image} alt="" loading="lazy" /><span><strong>{song.title}</strong><small>{song.artist}</small></span></div>)}</div></div>
          </article>

          <article className="about-taste-row about-taste-films">
            <div className="about-taste-index">04</div>
            <div className="about-taste-copy"><span>CERITA FAVORIT</span><h4>Film yang saya suka</h4><div className="about-film-strip">{favoriteFilms.map((film) => <figure key={film.title}><img src={film.image} alt={film.title} loading="lazy" /><figcaption>{film.title}</figcaption></figure>)}</div></div>
          </article>
        </div>
      </div>
    </section>
  );
}
