
import { ArrowUpRight, Code2, MapPin } from "lucide-react";
import { content, profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-[680px] w-full flex-col-reverse items-center justify-between gap-14 border-b border-white/10 px-6 py-20 md:flex-row md:px-[6vw]">
      <div className="max-w-2xl flex-1">
        <div className="mb-6 inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-xs text-[#a5a39b]">
          <span className="size-2 rounded-full bg-[#c9f31d] shadow-[0_0_12px_#c9f31d]" />
          {content.hero.availability}
        </div>

        <p className="text-lg text-[#a5a39b]">Halo, saya Ahmad —</p>

        <h1 className="my-6 max-w-full text-6xl font-bold leading-[.85] tracking-[-.08em] sm:text-7xl md:text-[8.5rem]">
          {profile.firstName}
          <br />
          <span className="text-[#c9f31d]">
            {profile.lastName}.
          </span>
        </h1>

        <h2 className="max-w-xl text-2xl font-normal leading-tight text-[#f1f0eb]">{profile.role} {content.hero.tagline}</h2>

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
          <a href="#projects" className="flex items-center gap-2 bg-[#c9f31d] px-5 py-3 text-sm font-bold text-[#151515] transition hover:bg-white">
            {content.hero.projectsCta}
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="border border-[#f1f0eb] px-5 py-3 text-sm transition hover:bg-[#f1f0eb] hover:text-[#151515]">
            {content.hero.contactCta}
          </a>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-[#c9f31d]">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={20} />
            {content.hero.githubCta}
          </a>
        </div>
      </div>

      <div className="relative w-[min(18rem,calc(100%-2rem))] shrink-0 md:w-[390px]">

        <div className="bg-[#f1f0eb] p-2 shadow-[14px_14px_0_#c9f31d]" role="img" aria-label={`Foto profil ${profile.name}`}>
          <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden bg-[repeating-linear-gradient(135deg,#6b6b64_0_2px,#373732_2px_8px)] text-8xl font-bold leading-none text-[#c9f31d]">
            <span>AN</span>
            <small className="mt-5 text-[10px] font-normal tracking-[.4em] text-[#f1f0eb]">{content.hero.avatarLabel}</small>
            <img
              src={profile.profileImage}
              alt={`Foto profil ${profile.name}`}
              className="absolute inset-0 h-full w-full object-cover"
              onError={(event) => { event.currentTarget.style.display = "none"; }}
            />
          </div>
        </div>

        <div className="absolute -right-8 top-5 flex items-center gap-3 border border-white/15 bg-[#151515] p-3 shadow-[6px_6px_0_#c9f31d]">
          <Code2 size={22} />
          <div>
            <strong className="block text-sm">{content.hero.developerLabel}</strong>
            <small className="text-[10px] text-[#a5a39b]">{content.hero.developerCaption}</small>
          </div>
        </div>

        <div className="absolute -bottom-5 -left-8 flex items-center gap-3 border border-white/15 bg-[#151515] p-3 shadow-[6px_6px_0_#c9f31d]">
          <span className="size-2 rounded-full bg-[#c9f31d]" />
          <div>
            <strong className="block text-sm">{content.hero.learningLabel}</strong>
            <small className="text-[10px] text-[#a5a39b]">{content.hero.learningCaption}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
