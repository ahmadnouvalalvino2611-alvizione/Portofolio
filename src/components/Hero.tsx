
import { Activity, ArrowUpRight, CircleDot, Code2, Gamepad2, MapPin, Trophy } from "lucide-react";
import { content, hobbies, profile } from "../data/portfolio";

const hobbyIcons = [Activity, Gamepad2, Trophy, CircleDot];

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-0 w-full flex-col-reverse items-center justify-between gap-12 border-b border-white/10 px-6 py-16 md:flex-row md:gap-16 md:px-[8vw] md:py-20">
      <div className="max-w-2xl flex-1">
        <p className="text-lg text-[#a5a39b]">Halo, saya Ahmad Nouval Alvino —</p>

        <h1 className="my-6 max-w-full font-serif text-6xl font-medium leading-[.85] tracking-[-.08em] sm:text-7xl md:text-[8.5rem]">
          {profile.firstName}
          <br />
          <span className="text-[#ff6b3d]">
            {profile.lastName}.
          </span>
        </h1>

        <h2 className="max-w-xl text-2xl font-light leading-tight text-[#f8fafc] md:text-3xl">{profile.role} {content.hero.tagline}</h2>

        <p className="mt-5 max-w-xl text-[#a5a39b]">
          {profile.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-[#a5a39b]">
          <MapPin size={16} />
          {profile.location}
          <span>•</span>
          {profile.class}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="flex items-center gap-2 rounded-lg bg-[#ff6b3d] px-5 py-3 text-sm font-bold text-[#080d1c] shadow-[0_10px_25px_rgba(255,107,61,.25)] transition hover:bg-white">
            {content.hero.projectsCta}
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="border border-[#f1f0eb] px-5 py-3 text-sm transition hover:bg-[#f1f0eb] hover:text-[#151515]">
            {content.hero.contactCta}
          </a>
        </div>

        <div className="mt-6 flex items-center gap-3 text-[#ff6b3d]">
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 p-2 transition hover:border-[#ff6b3d] hover:bg-[#ff6b3d] hover:text-[#080d1c]" aria-label="GitHub">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.1c-3.18.69-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.75.4-1.25.73-1.54-2.54-.29-5.2-1.27-5.2-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17a10.9 10.9 0 0 1 5.7 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.4-2.67 5.36-5.21 5.65.41.36.78 1.07.78 2.16v3.02c0 .3.2.66.79.55A11.3 11.3 0 0 0 12 .7Z" />
            </svg>
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 p-2 transition hover:border-[#ff6b3d] hover:bg-[#ff6b3d] hover:text-[#080d1c]" aria-label="Instagram">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" className="fill-current stroke-0" />
            </svg>
          </a>
        </div>

        <div className="mt-8 w-full">
          <h2 className="mb-4 font-serif text-2xl font-medium text-[#f8fafc]">Hobi Saya</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {hobbies.map((hobby, index) => {
              const Icon = hobbyIcons[index % hobbyIcons.length];

              return (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#151d2d] px-4 py-3 text-sm font-semibold text-[#f8fafc] transition hover:-translate-y-1 hover:border-[#ff6b3d] hover:text-[#ff6b3d]" key={hobby.title}>
                  <Icon size={17} aria-hidden="true" />
                  {hobby.title}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative w-[min(20rem,calc(100%-2rem))] shrink-0 md:w-[430px]">

        <div className="rounded-full border-2 border-[#ff6b3d] p-3 shadow-[0_0_0_10px_rgba(255,107,61,.08),0_0_0_20px_rgba(255,107,61,.18)]" role="img" aria-label={`Foto profil ${profile.name}`}>
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-full border border-[#ff6b3d] bg-[#151d2d]">
            <img
              src="/PotoProfil.png"
              alt={`Foto profil ${profile.name}`}
              className="absolute inset-0 h-full w-full object-cover"
              onError={(event) => { event.currentTarget.style.display = "none"; }}
            />
            <span className="text-8xl font-bold text-[#ff6b3d]"></span>
          </div>
        </div>

        <div className="absolute -right-8 top-5 hidden items-center gap-3 border border-white/15 bg-[#080d1c] p-3 shadow-[6px_6px_0_#ff6b3d]">
          <Code2 size={22} />
          <div>
            <strong className="block text-sm">{content.hero.developerLabel}</strong>
            <small className="text-[10px] text-[#a5a39b]">{content.hero.developerCaption}</small>
          </div>
        </div>

        <div className="absolute -bottom-5 -left-8 hidden items-center gap-3 border border-white/15 bg-[#080d1c] p-3 shadow-[6px_6px_0_#ff6b3d]">
          <span className="size-2 rounded-full bg-[#ff6b3d]" />
          <div>
            <strong className="block text-sm">{content.hero.learningLabel}</strong>
            <small className="text-[10px] text-[#a5a39b]">{content.hero.learningCaption}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
