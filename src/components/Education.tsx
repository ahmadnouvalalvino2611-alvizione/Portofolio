import { useState } from "react";
import { ArrowUpRight, GraduationCap, X } from "lucide-react";
import { content, education } from "../data/portfolio";

const educationDetails: Record<string, string> = {
  "SD Negeri Jugo 03": "Membangun fondasi belajar dan pengalaman awal yang membentuk rasa ingin tahu saya.",
  "SMP Negeri 1 Kesamben": "Memperluas wawasan, melatih kerja sama, dan mulai mengenal ketertarikan pada teknologi.",
  "SMK PGRI Wlingi": "Saat ini mendalami Rekayasa Perangkat Lunak melalui latihan HTML, CSS, JavaScript, PHP, Laravel, dan pengelolaan database.",
};

export default function Education() {
  const [selectedEducation, setSelectedEducation] = useState<(typeof education)[number] | null>(null);

  return (
    <section id="education" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[.2em] text-[#86efac]">{content.sections.education.label}</span>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-[.95] tracking-tight md:text-7xl">{content.sections.education.title} <span className="text-[#86efac]">{content.sections.education.highlight}.</span></h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-[#91a0b6]">Perjalanan belajar yang terus berkembang dari dasar hingga pengembangan aplikasi.</p>
      </div>

      <div className="relative grid gap-4 lg:grid-cols-3">
        <div className="pointer-events-none absolute left-8 right-8 top-8 hidden h-px bg-gradient-to-r from-[#22c55e]/0 via-[#22c55e]/70 to-[#22c55e]/0 lg:block" />
        {education.map((item, index) => (
          <article className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111d30]/80 p-6 shadow-[0_18px_45px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-1 hover:border-[#86efac]/60 hover:shadow-[0_22px_50px_rgba(34,197,94,.12)]" key={`${item.school}-${item.year}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="relative z-10 grid size-16 place-items-center rounded-2xl border border-[#86efac]/30 bg-[#0b1628] text-[#86efac] shadow-[0_0_25px_rgba(134,239,172,.12)] transition group-hover:bg-[#22c55e] group-hover:text-[#07101d]"><GraduationCap size={28} strokeWidth={1.7} /></div>
              <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] tracking-wider text-[#91a0b6]">0{index + 1}</span>
            </div>
            <div className="mt-8">
              <span className="font-mono text-xs text-[#86efac]">{item.year}</span>
              <h3 className="mt-2 text-xl font-bold text-[#f8fafc]">{item.school}</h3>
              <p className="mt-2 text-sm text-[#91a0b6]">{item.major}</p>
              {item.description && <p className="mt-1 text-sm text-[#d1fae5]">{item.description}</p>}
            </div>
            <button type="button" className="mt-6 flex w-fit items-center gap-2 text-sm font-semibold text-[#86efac] transition hover:gap-3 hover:text-white" onClick={() => setSelectedEducation(item)} aria-label={`Lihat detail ${item.school}`}>
              Lihat detail <ArrowUpRight size={16} />
            </button>
          </article>
        ))}
      </div>

      {selectedEducation && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#020617]/80 p-5 backdrop-blur-sm" role="presentation" onClick={() => setSelectedEducation(null)}>
          <article className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#86efac]/40 bg-[#0b1628] p-7 shadow-[0_25px_80px_rgba(0,0,0,.45)] md:p-9" role="dialog" aria-modal="true" aria-labelledby="education-detail-title" onClick={(event) => event.stopPropagation()}>
            <div className="absolute -right-16 -top-16 size-40 rounded-full bg-[#22c55e]/10 blur-2xl" />
            <button type="button" className="absolute right-5 top-5 rounded-full p-2 text-[#91a0b6] transition hover:bg-white/10 hover:text-white" onClick={() => setSelectedEducation(null)} aria-label="Tutup detail pendidikan"><X size={20} /></button>
            <span className="font-mono text-xs tracking-[.2em] text-[#86efac]">{selectedEducation.year}</span>
            <h2 id="education-detail-title" className="mt-3 pr-8 text-3xl font-bold text-white">{selectedEducation.school}</h2>
            <p className="mt-3 text-[#d1fae5]">{selectedEducation.major}</p>
            {selectedEducation.description && <p className="mt-1 text-sm text-[#91a0b6]">{selectedEducation.description}</p>}
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-7 text-[#91a0b6]">{educationDetails[selectedEducation.school] ?? "Pengalaman pendidikan yang menjadi bagian dari perjalanan pengembangan diri saya."}</p>
          </article>
        </div>
      )}
    </section>
  );
}
