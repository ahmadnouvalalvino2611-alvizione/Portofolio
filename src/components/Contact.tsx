import { Mail, MapPin, Music2, Phone } from "lucide-react";
import { content, profile } from "../data/portfolio";

function GithubMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.1c-3.18.69-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.75.4-1.25.73-1.54-2.54-.29-5.2-1.27-5.2-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17a10.9 10.9 0 0 1 5.7 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.4-2.67 5.36-5.21 5.65.41.36.78 1.07.78 2.16v3.02c0 .3.2.66.79.55A11.3 11.3 0 0 0 12 .7Z" /></svg>;
}

function InstagramMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" className="fill-current stroke-0" /></svg>;
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-8 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.contact.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.contact.title}</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-white/10 bg-[#151d2d] p-8 md:p-10">
          <h3 className="mb-8 text-2xl font-bold text-[#f8fafc]">{content.sections.contact.informationTitle}</h3>
          <div className="space-y-6">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><Mail size={21} /></span>
              <span className="text-left"><strong className="block text-sm font-normal text-[#a5a39b]">{content.sections.contact.emailLabel}</strong><span className="text-sm text-[#f8fafc]">{profile.email}</span></span>
            </a>
            <a href={`https://wa.me/62${profile.phone.slice(1)}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><Phone size={21} /></span>
              <span className="text-left"><strong className="block text-sm font-normal text-[#a5a39b]">{content.sections.contact.phoneLabel}</strong><span className="text-sm text-[#f8fafc]">{profile.phone}</span></span>
            </a>
            <a href={profile.locationUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><MapPin size={21} /></span>
              <span className="min-w-0 text-left"><strong className="block text-sm font-normal text-[#a5a39b]">{content.sections.contact.locationLabel}</strong><span className="break-words text-sm text-[#f8fafc]">{profile.location}</span></span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151d2d] p-8 md:p-10">
          <h3 className="mb-8 text-2xl font-bold text-[#f8fafc]">{content.sections.contact.followTitle}</h3>
          <div className="space-y-6">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><GithubMark /></span>
              <span className="text-left"><strong className="block text-sm font-normal text-[#a5a39b]">GitHub</strong><span className="text-sm text-[#f8fafc]">ahmadnouvalalvino-alvizione</span></span>
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><InstagramMark /></span>
              <span className="text-left"><strong className="block text-sm font-normal text-[#a5a39b]">Instagram</strong><span className="text-sm text-[#f8fafc]">@ahmadnouvalalvino</span></span>
            </a>
            <a href={profile.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="flex items-center gap-4 rounded-xl transition hover:text-[#ff6b3d]">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"><Music2 size={21} /></span>
              <span className="text-left"><strong className="block text-sm font-normal text-[#a5a39b]">TikTok</strong><span className="text-sm text-[#f8fafc]">@kalivaro67</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
