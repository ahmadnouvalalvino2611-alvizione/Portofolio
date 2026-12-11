import { useEffect, useState } from "react";
import { hobbies as fallbackHobbies } from "../data/portfolio";
import { loadHobbies, type PortfolioHobby } from "../lib/portfolioService";

const hobbyDescriptions: Record<string, string> = {
  Berlari: "Menjaga energi dan melatih konsistensi di luar.",
  "Bermain Game": "Mencari inspirasi dari cara game membangun interaksi dan cerita.",
  "Bermain Sepak Bola": "Belajar kerja sama, komunikasi, dan membaca situasi dengan cepat.",
  Voli: "Aktivitas ringan yang mengajarkan ritme dan kekompakan bersama tim.",
};

export default function Hobbies() {
  const [hobbies, setHobbies] = useState<PortfolioHobby[]>(fallbackHobbies);

  useEffect(() => {
    void loadHobbies().then(setHobbies);
  }, []);

  return (
    <section id="hobbies" className="scroll-text-reveal mx-auto w-full border-t border-white/10 px-6 py-20 md:px-[6vw] md:py-28">
      <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[.25em] text-[#f6d45a]"></span>
          <h2 className="mt-5 max-w-3xl font-serif text-5xl font-medium uppercase leading-[.9] tracking-[-.06em] text-[#f8fafc] md:text-8xl">Hobi <span className="text-[#f6d45a]">saya</span></h2>
        </div>
      </div>

      <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((hobby) => (
          <article className="hobby-card group relative flex min-w-0 flex-col overflow-hidden border-b border-r border-white/10 bg-[#0b1220]/60 transition duration-300 hover:bg-[#12251d]" key={hobby.title}>
            <figure className="relative aspect-[4/5] overflow-hidden bg-[#111d30]">
              <img src={hobby.image} alt={hobby.title} className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07101d] via-transparent to-transparent opacity-90" />
              <figcaption className="absolute inset-x-5 bottom-5">
                <span className="mb-3 block h-px w-10 bg-[#f6d45a] transition-all duration-300 group-hover:w-20" />
                <h3 className="text-lg font-bold uppercase leading-tight tracking-wide text-white">{hobby.title}</h3>
              </figcaption>
            </figure>
            <p className="flex-1 p-5 text-sm leading-6 text-[#91a0b6]">{hobby.description || hobbyDescriptions[hobby.title] || "Aktivitas yang membantu saya terus berkembang."}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
