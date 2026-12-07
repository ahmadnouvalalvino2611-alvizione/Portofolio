import { hobbies } from "../data/portfolio";

const hobbyDescriptions: Record<string, string> = {
  Berlari: "Menjaga energi dan melatih konsistensi di luar depan layar.",
  "Bermain Game": "Mencari inspirasi dari cara game membangun interaksi dan cerita.",
  "Bermain Sepak Bola": "Belajar kerja sama, komunikasi, dan membaca situasi dengan cepat.",
  Voli: "Aktivitas ringan yang mengajarkan ritme dan kekompakan bersama tim.",
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-tight text-[#f8fafc] md:text-7xl">Hobi</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#91a0b6]"></p>
      </div>

      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((hobby) => (
          <article className="hobby-card group relative py-2" key={hobby.title}>
            <div className="mb-5 h-36 overflow-hidden rounded-xl bg-[#111d30]">
              <img src={hobby.image} alt={hobby.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <span className="mb-4 block size-2 rounded-full bg-green-400 shadow-[0_0_14px_rgba(74,222,128,.65)] transition group-hover:scale-150" />
            <h3 className="text-lg font-bold leading-tight text-[#f8fafc] transition group-hover:text-green-300">{hobby.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#91a0b6]">{hobbyDescriptions[hobby.title]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
