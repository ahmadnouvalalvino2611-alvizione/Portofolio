import { CalendarDays, X } from "lucide-react";
import { useEffect, useState } from "react";
import { content, favoriteFilms, favoriteGames, favoriteSongs, hobbies as fallbackHobbies, profile as fallbackProfile } from "../data/portfolio";
import { loadHobbies, loadProfile, type PortfolioHobby, type PortfolioProfile } from "../lib/portfolioService";

export default function About() {
  const [profile, setProfile] = useState<PortfolioProfile>(fallbackProfile);
  const [hobbies, setHobbies] = useState<PortfolioHobby[]>(fallbackHobbies);
  const [selectedFilm, setSelectedFilm] = useState<(typeof favoriteFilms)[number] | null>(null);
  const aboutSection = content.sections.about;

  useEffect(() => {
    void loadProfile().then(setProfile);
    void loadHobbies().then(setHobbies);
  }, []);

  useEffect(() => {
    if (!selectedFilm) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setSelectedFilm(null);
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedFilm]);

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

      <div className="about-developer-intro">
        <div>
          <span className="about-developer-kicker">JUNIOR WEB DEVELOPER / RPL STUDENT</span>
          <h3>Belajar lewat <em>proyek nyata.</em></h3>
          <p>{profile.aboutIntroduction}</p>
          <p>Salah satu proyek saya adalah <a className="text-[#f6d45a] underline" href="https://undangan-wedding-jawa.vercel.app/" target="_blank" rel="noreferrer">Undangan Wedding</a>, undangan pernikahan digital yang saya buat dengan HTML dan CSS. <a className="text-[#f6d45a] underline" href="https://github.com/ahmadnouvalalvino2611-alvizione/Undangan-Wedding" target="_blank" rel="noreferrer">Lihat kode di GitHub</a>.</p>
        </div>
      </div>

      <div className="about-developer-grid">
        <article className="about-developer-card about-journey-card">
          <div className="about-developer-card-heading"><span>01 / JOURNEY</span><h3>Perjalanan belajar</h3></div>
          <div className="about-journey-list">
            {profile.journey.map((step, index) => <div className="about-journey-item" key={step.title}><b>0{index + 1}</b><div><strong>{step.title}</strong><span>{step.description}</span></div></div>)}
          </div>
        </article>

        <article className="about-developer-card about-focus-card">
          <div className="about-developer-card-heading"><span>02 / CURRENT FOCUS</span><h3>Yang sedang saya dalami</h3></div>
          <div className="about-focus-list">
            {profile.technicalInterests.map((interest) => <div className="about-focus-item" key={interest.title}><div><strong>{interest.title}</strong><span>{interest.description}</span></div><small>{interest.status}</small></div>)}
          </div>
        </article>

        <article className="about-developer-card about-direction-card">
          <div className="about-developer-card-heading"><span>03 / NEXT DIRECTION</span><h3>Arah berikutnya</h3></div>
          <p className="about-direction-copy">{profile.vision}</p>
          <div className="about-direction-line"><i />Terus membangun, belajar, dan berkembang.</div>
        </article>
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
            <div className="about-taste-copy"><span>HOBI</span><h4>Aktivitas yang sering saya lakukan</h4><div className="about-hobby-gallery">{hobbies.map((hobby) => <figure key={hobby.title}><img src={hobby.image} alt={hobby.title} loading="lazy" /><figcaption>{hobby.title}</figcaption></figure>)}</div></div>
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
            <div className="about-taste-copy"><span>CERITA FAVORIT</span><h4>Film & Serial Favorit</h4><div className="about-film-strip">{favoriteFilms.map((film) => <button type="button" className="about-film-card" key={film.title} onClick={() => setSelectedFilm(film)}><img src={film.image} alt={film.title} loading="lazy" /><span>{film.title}</span></button>)}</div></div>
          </article>
        </div>
      </div>

      {selectedFilm && <div className="about-film-modal" role="presentation" onClick={() => setSelectedFilm(null)}>
        <article className="about-film-modal-card" role="dialog" aria-modal="true" aria-label={`Detail ${selectedFilm.title}`} onClick={(event) => event.stopPropagation()}>
          <button type="button" className="about-film-modal-close" onClick={() => setSelectedFilm(null)} aria-label="Tutup detail film"><X size={18} /></button>
          <img src={selectedFilm.image} alt={selectedFilm.title} />
          <div><span>{selectedFilm.genre}</span><h3>{selectedFilm.title}</h3><p>{selectedFilm.description}</p></div>
        </article>
      </div>}
    </section>
  );
}
